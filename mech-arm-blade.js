// Asset: mech_arm_blade | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon | Rig: handheld_showcase | Pivot: grip-center (+Y tip, +Z edge)
export const meta = {
    id: 'mech_arm_blade',
    name: 'Mech Arm Blade',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.68, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'retractable_blade', 'energy_core'],
    sceneTags: ['weapon', 'mech', 'arm_blade', 'scifi', 'cyber', 'melee', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'vanguard_white', options: ['vanguard_white', 'tactical_stealth', 'crimson_ace'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeLength: { type: 'number', group: 'proportion', default: 0.86, min: 0.64, max: 1.06, step: 0.06 },
        gauntletWidth: { type: 'number', group: 'proportion', default: 0.24, min: 0.18, max: 0.30, step: 0.02 },
        hasSubBlade: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Vanguard Plasma Blade', values: { colorway: 'vanguard_white', accentColor: '', bladeLength: 0.86, gauntletWidth: 0.24, hasSubBlade: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact CQC Vibroblade', values: { colorway: 'tactical_stealth', accentColor: '', bladeLength: 0.64, gauntletWidth: 0.18, hasSubBlade: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Titan Buster Arm Blade', values: { colorway: 'crimson_ace', accentColor: '', bladeLength: 1.06, gauntletWidth: 0.30, hasSubBlade: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Overdrive Night Edge', values: { colorway: 'tactical_stealth', accentColor: '#00E5FF', bladeLength: 0.92, gauntletWidth: 0.24, hasSubBlade: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Heavy Siege Cleaver', values: { colorway: 'crimson_ace', accentColor: '#FF9E2C', bladeLength: 0.78, gauntletWidth: 0.28, hasSubBlade: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['mecha_titan_walker', 'mech_plasma_cannon', 'mech_jetpack_wings', 'cyber_energy_shield'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeBeveledExtrude, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['vanguard_white', 'tactical_stealth', 'crimson_ace'], 'vanguard_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeLength = clamp(options.bladeLength, 0.64, 1.06, 0.86);
    const gauntletWidth = clamp(options.gauntletWidth, 0.18, 0.30, 0.24);
    const hasSubBlade = options.hasSubBlade !== undefined ? Boolean(options.hasSubBlade) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bladeLength, gauntletWidth, hasSubBlade, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({
        id: meta.id, name: meta.name, sceneTags: meta.sceneTags,
        rarity: hasSubBlade ? 'legendary' : 'epic', hostRoleTrack: 'scifi_trooper'
    });

    const PALETTES = {
        vanguard_white: { armor: '#E6EDF5', trim: '#2F6FD6', blade: '#C8D6E4', frame: '#343B46', grip: '#242930', glow: '#00E5FF', decalBg: '#232933' },
        tactical_stealth: { armor: '#434C59', trim: '#D4A24C', blade: '#AEB9C6', frame: '#262C35', grip: '#1E2228', glow: '#FF9E2C', decalBg: '#1C2129' },
        crimson_ace: { armor: '#C93B4B', trim: '#D4A24C', blade: '#D6DFE8', frame: '#2E323B', grip: '#22252C', glow: '#FF3B6B', decalBg: '#2A1D24' }
    };
    const pal = PALETTES[colorway] || PALETTES.vanguard_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        gripLen: 0.22 * S,
        rGrip: 0.024 * S,
        gauntletW: gauntletWidth * S,
        gauntletH: 0.44 * S,
        gauntletThickX: 0.135 * S,
        emitterY: 0.22 * S,
        bladeLen: bladeLength * S,
        bladeWBase: 0.155 * S,
        bladeThickX: 0.044 * S,
        rPod: 0.028 * S,
        rCore: 0.036 * S,
        rRivet: 0.011 * S,
        slideStroke: 0.22 * S,
        hasSubBlade
    });

    const matArmor = makeMat('mat_arm_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.42, metalness: 0.12, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_arm_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
    });
    const matBlade = makeMat('mat_arm_blade', 'metal_hardware', {
        color: pal.blade, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92
    });
    const matFrame = makeMat('mat_arm_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.38, metalness: 0.52, hdrMetalness: 0.84
    });
    const matGrip = makeMat('mat_arm_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.84, metalness: 0.04, microKind: 'knurled_grip'
    });
    const matCore = makeMat('mat_arm_core', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });
    const matLens = makeMat('mat_arm_lens', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.34, depthWrite: false
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.vanguard_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_arm_armor) matByName.mat_arm_armor.color.set(p.armor);
        if (matByName.mat_arm_trim) matByName.mat_arm_trim.color.set(p.trim);
        if (matByName.mat_arm_blade) matByName.mat_arm_blade.color.set(p.blade);
        if (matByName.mat_arm_frame) matByName.mat_arm_frame.color.set(p.frame);
        if (matByName.mat_arm_core) {
            matByName.mat_arm_core.color.set(g);
            setDayEmissive(matByName.mat_arm_core, g, 0.38);
            setNightEmissive(matByName.mat_arm_core, g, 1.50);
        }
    });

    // Layer 1: Sculpted tactical grip centered strictly at [0, 0, 0] + inner mech chassis spine
    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matFrame, gem: matCore }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'knurled_tactical', name: 'arm_tactical_grip'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const chassisGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.gauntletThickX * 0.72, L.gauntletH * 0.96, L.gauntletW * 0.56, 0.014 * S, 2, 2.5));
    const innerChassis = markNamedPart(makeMesh('arm_inner_chassis', chassisGeo, matFrame));
    innerChassis.position.set(0, -0.01 * S, -L.gauntletW * 0.34);
    animGroup.add(innerChassis);
    chassisGeo.dispose();

    const bridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.gauntletThickX * 0.46, 0.042 * S, L.gauntletW * 0.48, 0.008 * S, 2, 2.4));
    const topBridge = makeMesh('grip_bridge_top', bridgeGeo, matFrame);
    topBridge.position.set(0, gripRes.topY - 0.004 * S, -L.gauntletW * 0.16);
    animGroup.add(topBridge);
    const botBridge = makeMesh('grip_bridge_bot', bridgeGeo, matFrame);
    botBridge.position.set(0, gripRes.pommelBottomY + 0.016 * S, -L.gauntletW * 0.16);
    animGroup.add(botBridge);
    bridgeGeo.dispose();

    const cuffGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.gauntletThickX * 0.94, 0.072 * S, L.gauntletW * 0.84, 0.016 * S, 2, 2.4));
    const rearCuff = markNamedPart(makeMesh('forearm_rear_cuff', cuffGeo, matArmor));
    rearCuff.position.set(0, -0.215 * S, -L.gauntletW * 0.24);
    animGroup.add(rearCuff);
    cuffGeo.dispose();

    const cushionGeo = makeRoundedBox(L.gauntletThickX * 0.76, 0.052 * S, L.gauntletW * 0.62, 0.012 * S, 2, 2.3);
    const rearCushion = makeMesh('forearm_cushion', cushionGeo, matGrip);
    rearCushion.position.set(0, -0.228 * S, -L.gauntletW * 0.14);
    animGroup.add(rearCushion);
    cushionGeo.dispose();

    // Layer 2: Armored gauntlet vambrace shell, emitter collar, recessed vents & asymmetric capacitor pod
    const shellPts = [
        [-L.gauntletW * 0.78, -0.20 * S],
        [-L.gauntletW * 0.86, 0.02 * S],
        [-L.gauntletW * 0.68, 0.21 * S],
        [-L.gauntletW * 0.18, 0.24 * S],
        [-L.gauntletW * 0.12, 0.10 * S],
        [-L.gauntletW * 0.26, -0.18 * S]
    ];
    const shellGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(shellPts, L.gauntletThickX * 0.98, 0.014 * S, {
        axis: 'x', cornerRadius: 0.016 * S, bevelSegments: 2
    }), 0.14);
    const gauntletShell = markNamedPart(makeMesh('gauntlet_armor_shell', shellGeo, matArmor));
    gauntletShell.position.set(0, 0, 0);
    animGroup.add(gauntletShell);
    shellGeo.dispose();

    const collarPts = [
        [-L.gauntletW * 0.62, -0.045 * S],
        [L.gauntletW * 0.56, -0.036 * S],
        [L.gauntletW * 0.64, 0.032 * S],
        [L.gauntletW * 0.42, 0.072 * S],
        [-L.gauntletW * 0.48, 0.068 * S],
        [-L.gauntletW * 0.72, 0.018 * S]
    ];
    const collarGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(collarPts, L.gauntletThickX * 1.18, 0.012 * S, {
        axis: 'x', cornerRadius: 0.014 * S, bevelSegments: 2
    }), 0.15);
    const emitterCollar = markNamedPart(makeMesh('emitter_collar', collarGeo, matTrim));
    emitterCollar.position.set(0, L.emitterY, 0);
    animGroup.add(emitterCollar);
    collarGeo.dispose();

    const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.24 * S, L.gauntletW * 0.58, 0.010 * S, 2, 2.5));
    let cheekRMesh = null;
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const cheek = markNamedPart(makeMesh(`gauntlet_cheek_${tag}`, cheekGeo, matArmor));
        cheek.position.set(sx * (L.gauntletThickX * 0.50), 0.015 * S, -L.gauntletW * 0.36);
        animGroup.add(cheek);
        if (sx < 0) cheekRMesh = cheek;

        const ventGeo = makeRecessedPanel(0.022 * S, 0.092 * S, 0.064 * S, 0.010 * S, 0.008 * S, 0.004 * S, {
            upAxis: sx > 0 ? '+x' : '-x'
        });
        const vent = makeMesh(`gauntlet_vent_${tag}`, ventGeo, matFrame);
        vent.position.set(sx * (L.gauntletThickX * 0.50 + 0.014 * S), 0.068 * S, -L.gauntletW * 0.46);
        animGroup.add(vent);
        ventGeo.dispose();

        const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.115 * S, 0.044 * S, 0.005 * S, 2, 2.4));
        const exhaustFin = makeMesh(`exhaust_fin_${tag}`, finGeo, matTrim);
        exhaustFin.position.set(sx * (L.gauntletThickX * 0.34), -0.105 * S, -L.gauntletW * 0.78);
        exhaustFin.rotation.x = -0.18;
        animGroup.add(exhaustFin);
        finGeo.dispose();

        makeStrutBetween(
            `hydraulic_strut_${tag}`,
            [sx * (L.gauntletThickX * 0.44), -0.185 * S, -L.gauntletW * 0.10],
            [sx * (L.gauntletThickX * 0.50), L.emitterY - 0.018 * S, L.gauntletW * 0.24],
            [0.012 * S, 0.010 * S],
            matBlade,
            { embed: 0.016 * S, radialSeg: 8, parent: animGroup }
        );
    }
    cheekGeo.dispose();

    // Asymmetric hero accent: left-side plasma capacitor pod + braided conduit hose
    const podProfile = [
        [0, -0.072 * S], [L.rPod * 0.72, -0.068 * S], [L.rPod, -0.048 * S],
        [L.rPod, 0.048 * S], [L.rPod * 0.78, 0.068 * S], [0, 0.072 * S]
    ];
    const podGeo = bakeConvexEdgeHighlight(makeLatheProfile(podProfile, 14), 0.12);
    const capPod = markNamedPart(makeMesh('capacitor_pod_l', podGeo, matTrim));
    capPod.position.set(L.gauntletThickX * 0.62, -0.035 * S, -L.gauntletW * 0.30);
    animGroup.add(capPod);
    podGeo.dispose();

    const podRingGeo = new THREE.TorusGeometry(L.rPod * 1.02, 0.005 * S, 6, 14);
    const podRing = makeMesh('capacitor_glow_ring_l', podRingGeo, matCore, false);
    podRing.rotation.x = Math.PI * 0.5;
    podRing.position.set(L.gauntletThickX * 0.62, 0.022 * S, -L.gauntletW * 0.30);
    animGroup.add(podRing);
    podRingGeo.dispose();

    const hoseGeo = makeTaperedTube([
        [L.gauntletThickX * 0.62, 0.032 * S, -L.gauntletW * 0.30],
        [L.gauntletThickX * 0.72, 0.115 * S, -L.gauntletW * 0.18],
        [L.gauntletThickX * 0.52, L.emitterY - 0.01 * S, -L.gauntletW * 0.06]
    ], [0.010 * S, 0.009 * S, 0.010 * S], 14, 8, { profile: 'round' });
    animGroup.add(makeMesh('capacitor_hose_l', hoseGeo, matGrip));
    hoseGeo.dispose();

    // Right-side 512px mecha technical designation decal on unobstructed cheek face
    const serialDecalMat = makeCanvasDecal('mat_arm_serial_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.decalBg;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.trim;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(28, 32, w - 56, 22);
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 54px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('RX-04', w * 0.5, h * 0.48, w - 56);
        ctx2d.fillStyle = pal.trim;
        ctx2d.font = 'bold 28px monospace';
        ctx2d.fillText('HF-BLADE', w * 0.5, h * 0.76, w - 56);
    }, { width: 256, height: 256, roughness: 0.32, metalness: 0.25 });
    if (cheekRMesh) {
        mountSurfaceDecal('arm_serial_decal', cheekRMesh, serialDecalMat, [0.088 * S, 0.088 * S], {
            face: '-x', surfaceOffset: 0.0045 * S, offsetUV: [0, -0.042 * S], conformToSurface: 'auto', parent: animGroup
        });
    }

    // Domed hex rivets along emitter collar & gauntlet spine
    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        for (const [idx, rz] of [[-0.08 * S], [0.06 * S]].entries()) {
            const riv = makeMesh(`collar_rivet_${tag}_${idx}`, rivetGeo, matBlade);
            riv.position.set(sx * (L.gauntletThickX * 0.59), L.emitterY + 0.012 * S, rz[0]);
            animGroup.add(riv);
        }
    }
    rivetGeo.dispose();

    // Layer 3: Recessed dorsal reactor bay + core_pivot energy crystal + clear sensor lens
    const coreBayGeo = makeRecessedPanel(0.082 * S, 0.112 * S, 0.028 * S, 0.012 * S, 0.010 * S, 0.005 * S, { upAxis: '-z' });
    const coreBay = markNamedPart(makeMesh('core_bay_housing', coreBayGeo, matFrame));
    coreBay.position.set(0, 0.055 * S, -L.gauntletW * 0.80);
    animGroup.add(coreBay);
    coreBayGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, 0.055 * S, -L.gauntletW * 0.82], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 20, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)));
    corePivot.add(makeMesh('arm_core_crystal', gemGeo, matCore, false));
    gemGeo.dispose();

    const lensGeo = makeRoundedBox(0.064 * S, 0.092 * S, 0.018 * S, 0.006 * S, 2, 2.3);
    const coreLens = makeMesh('core_bay_lens', lensGeo, matLens, false);
    coreLens.position.set(0, 0.055 * S, -L.gauntletW * 0.865);
    animGroup.add(coreLens);
    lensGeo.dispose();

    // Layer 4: Retractable prismatic_slide blade carrier + swept high-frequency mech blade
    const bladeSlidePivot = markNamedPart(mountPivotAtLocal('blade_slide_pivot', animGroup, [0, L.emitterY + 0.032 * S, 0], {
        role: 'blade_extend', kind: 'prismatic_slide', axes: ['y'],
        limitsMeters: { y: [-L.slideStroke, 0] }, defaultOpenRatio: 0
    }));
    const bladeSlideOffset = makeOffsetGroup(bladeSlidePivot, 'blade_slide_offset');

    const bLen = L.bladeLen;
    const bW = L.bladeWBase;
    const mainBladePts = [
        [-bW * 0.42, -0.03 * S],
        [bW * 0.56, -0.02 * S],
        [bW * 0.64, bLen * 0.24],
        [bW * 0.52, bLen * 0.72],
        [bW * 0.14, bLen],
        [-bW * 0.18, bLen * 0.90],
        [-bW * 0.34, bLen * 0.58],
        [-bW * 0.24, bLen * 0.48],
        [-bW * 0.46, bLen * 0.26]
    ];
    const mainBladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(mainBladePts, L.bladeThickX, 0.011 * S, {
        axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2
    }), 0.16);
    const mainBladeMesh = markNamedPart(makeMesh('mech_primary_blade', mainBladeGeo, matBlade));
    bladeSlideOffset.add(mainBladeMesh);
    mainBladeGeo.dispose();

    const spinePts = [
        [-bW * 0.48, -0.035 * S],
        [-bW * 0.16, -0.035 * S],
        [-bW * 0.10, bLen * 0.62],
        [-bW * 0.28, bLen * 0.68],
        [-bW * 0.46, bLen * 0.26]
    ];
    const spineGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(spinePts, L.bladeThickX * 1.24, 0.008 * S, {
        axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2
    }), 0.12);
    bladeSlideOffset.add(markNamedPart(makeMesh('blade_spine_rail', spineGeo, matFrame)));
    spineGeo.dispose();

    const conduitGeo = makeRoundedBox(L.bladeThickX * 1.12, bLen * 0.68, 0.016 * S, 0.004 * S, 2, 2.4);
    const energyStrip = makeMesh('blade_energy_conduit', conduitGeo, matCore, false);
    energyStrip.position.set(0, bLen * 0.44, bW * 0.22);
    energyStrip.rotation.x = 0.04;
    bladeSlideOffset.add(energyStrip);
    conduitGeo.dispose();

    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.14 * S, bW * 0.54, 0.006 * S, 2, 2.4));
    for (const sx of [-1, 1]) {
        const clampMesh = makeMesh(`blade_root_clamp_${sx > 0 ? 'l' : 'r'}`, clampGeo, matTrim);
        clampMesh.position.set(sx * (L.bladeThickX * 0.58), 0.055 * S, 0.01 * S);
        bladeSlideOffset.add(clampMesh);
    }
    clampGeo.dispose();

    // Layer 5: Structural toggle (hasSubBlade) — forward parrying fang + twin forearm stabilizer winglets
    if (L.hasSubBlade) {
        const subLen = bLen * 0.36;
        const subPts = [
            [L.gauntletW * 0.34, -0.01 * S],
            [L.gauntletW * 0.72, 0.02 * S],
            [L.gauntletW * 0.88, subLen * 0.72],
            [L.gauntletW * 0.52, subLen],
            [L.gauntletW * 0.30, subLen * 0.54]
        ];
        const subBladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(subPts, L.bladeThickX * 0.74, 0.008 * S, {
            axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2
        }), 0.15);
        const subBlade = markNamedPart(makeMesh('mech_sub_blade', subBladeGeo, matBlade));
        subBlade.position.set(0, L.emitterY + 0.01 * S, 0);
        animGroup.add(subBlade);
        subBladeGeo.dispose();

        const subGlowGeo = makeRoundedBox(L.bladeThickX * 0.84, subLen * 0.56, 0.012 * S, 0.003 * S, 2, 2.2);
        const subGlow = makeMesh('sub_blade_glow', subGlowGeo, matCore, false);
        subGlow.position.set(0, L.emitterY + subLen * 0.44, L.gauntletW * 0.58);
        subGlow.rotation.x = -0.24;
        animGroup.add(subGlow);
        subGlowGeo.dispose();

        const wingPts = [
            [0, 0], [0.095 * S, -0.055 * S], [0.082 * S, -0.165 * S], [0, -0.115 * S]
        ];
        const wingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(wingPts, 0.018 * S, 0.005 * S, {
            axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 2
        }), 0.12);
        for (const sx of [-1, 1]) {
            const wing = markNamedPart(makeMesh(`stabilizer_wing_${sx > 0 ? 'l' : 'r'}`, wingGeo, matTrim));
            wing.position.set(sx * (L.gauntletThickX * 0.50), -0.04 * S, -L.gauntletW * 0.54);
            wing.rotation.y = sx > 0 ? -0.32 : Math.PI + 0.32;
            animGroup.add(wing);
        }
        wingGeo.dispose();
    }

    // Standard Sockets & Analytical Colliders
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', bladeSlideOffset, [0, bLen, bW * 0.14], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider([innerChassis, gauntletShell, emitterCollar], {
        name: 'col_arm_gauntlet', type: 'box', parentNode: animGroup, layer: 'equipment'
    });
    addAutoCollider(bladeSlideOffset, {
        name: 'col_arm_blade', type: 'capsule', axis: 'y', parentNode: bladeSlideOffset, layer: 'equipment'
    });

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