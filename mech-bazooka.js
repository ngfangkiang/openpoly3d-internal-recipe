// Asset: mech_bazooka | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon (ranged_firearm) | Rig: handheld_showcase | Pivot: grip-center (+Z muzzle)
export const meta = {
    id: 'mech_bazooka',
    name: 'Titan Mech Bazooka',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.78, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_ranged', 'two_handed_launcher', 'recoil_slide', 'energy_core'],
    sceneTags: ['weapon', 'bazooka', 'rocket_launcher', 'mech', 'scifi', 'trooper', 'heavy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        barrelLength: { type: 'number', group: 'proportion', default: 0.80, min: 0.62, max: 0.98, step: 0.06 },
        boreScale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 },
        attachmentKit: { type: 'select', group: 'structure', default: 'full_tactical', options: ['full_tactical', 'optic_only', 'drum_only', 'stripped'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Ace Commander Bazooka', values: { rarity: 'legendary', accentColor: '', barrelLength: 0.80, boreScale: 1.0, attachmentKit: 'full_tactical', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Scout Recoilless Tube', values: { rarity: 'rare', accentColor: '', barrelLength: 0.62, boreScale: 0.85, attachmentKit: 'stripped', nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Siege Titan Cannon', values: { rarity: 'legendary', accentColor: '', barrelLength: 0.98, boreScale: 1.20, attachmentKit: 'full_tactical', nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Cyber Night Optics', values: { rarity: 'epic', accentColor: '#00E5FF', barrelLength: 0.86, boreScale: 1.05, attachmentKit: 'optic_only', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Salvo Drum Launcher', values: { rarity: 'epic', accentColor: '#FF9E2C', barrelLength: 0.74, boreScale: 1.15, attachmentKit: 'drum_only', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['mech_shoulder_missile_pod', 'heavy_mech_shield', 'plasma_rocket_warhead', 'ace_mech_trooper'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeBeveledExtrude, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barrelLength = clamp(options.barrelLength, 0.62, 0.98, 0.80);
    const boreScale = clamp(options.boreScale, 0.85, 1.20, 1.0);
    const attachmentKit = pick(options.attachmentKit, ['full_tactical', 'optic_only', 'drum_only', 'stripped'], 'full_tactical');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ rarity, accentColor, barrelLength, boreScale, attachmentKit, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({
        id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity, hostRoleTrack: 'scifi_trooper'
    });

    const PALETTES = {
        rare: { armor: '#5D6B5E', frame: '#363C44', steel: '#A8B4C0', trim: '#D4A24C', rubber: '#262A30', stripe: '#E8A838', glow: '#39FF88' },
        epic: { armor: '#DCE4EE', frame: '#323946', steel: '#B8C6D4', trim: '#2F6FD6', rubber: '#232830', stripe: '#2F6FD6', glow: '#00E5FF' },
        legendary: { armor: '#C93B4B', frame: '#2E343E', steel: '#C2CEDB', trim: '#D4A24C', rubber: '#24282E', stripe: '#F2C14E', glow: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const hasOptic = attachmentKit === 'full_tactical' || attachmentKit === 'optic_only';
    const hasDrum = attachmentKit === 'full_tactical' || attachmentKit === 'drum_only';
    const hasHeatShield = attachmentKit === 'full_tactical' || attachmentKit === 'drum_only';

    const rBore = 0.068 * boreScale * S;
    const rTube = 0.088 * boreScale * S;
    const L = strictLayout({
        S,
        rGrip: 0.025 * S,
        gripLen: 0.165 * S,
        barrelY: 0.175 * S,
        rBore,
        rTube,
        rVenturi: rTube * 1.38,
        recW: rTube * 2.48,
        recH: rTube * 2.28,
        recRearZ: -0.24 * S,
        recFrontZ: 0.22 * S,
        venturiRearZ: -0.48 * S,
        barrelStartZ: 0.18 * S,
        barrelLen: barrelLength * S,
        muzzleBrakeLen: 0.135 * S,
        recoilStroke: 0.075 * S,
        foregripZ: 0.29 * S,
        foregripY: 0.015 * S,
        rDrum: 0.105 * boreScale * S,
        drumThick: 0.092 * S,
        rOptic: 0.044 * S,
        hasOptic,
        hasDrum,
        hasHeatShield
    });

    const muzzleZ = L.barrelStartZ + L.barrelLen + L.muzzleBrakeLen;

    const matArmor = makeMat('mat_bz_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.36, metalness: 0.22, hdrMetalness: 0.56,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matFrame = makeMat('mat_bz_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84,
        microKind: 'panel_lines', weathering: 'subtle'
    });
    const matSteel = makeMat('mat_bz_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
    });
    const matTrim = makeMat('mat_bz_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
    });
    const matRubber = makeMat('mat_bz_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_bz_glass', 'glass_clear', {
        color: '#6CC6F0', roughness: 0.10, metalness: 0.14, transparent: true, opacity: 0.72, depthWrite: false
    });
    const matCore = makeMat('mat_bz_core', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bz_armor) matByName.mat_bz_armor.color.set(p.armor);
        if (matByName.mat_bz_frame) matByName.mat_bz_frame.color.set(p.frame);
        if (matByName.mat_bz_steel) matByName.mat_bz_steel.color.set(p.steel);
        if (matByName.mat_bz_trim) matByName.mat_bz_trim.color.set(p.trim);
        if (matByName.mat_bz_core) {
            matByName.mat_bz_core.color.set(g);
            setDayEmissive(matByName.mat_bz_core, g, 0.38);
            setNightEmissive(matByName.mat_bz_core, g, 1.55);
        }
    });

    // 1. Pistol Grip (strictly centered at [0, 0, 0]), Trigger Guard & Receiver Bridge
    const gripRes = buildSculptedWeaponGrip({ grip: matRubber, metal: matFrame, gem: matCore }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'knurled_tactical', name: 'bazooka_grip'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const triggerGuardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0.01 * S, -0.055 * S], [0.095 * S, -0.055 * S], [0.115 * S, 0.015 * S], [0.10 * S, 0.075 * S],
        [0.078 * S, 0.075 * S], [0.090 * S, 0.012 * S], [0.075 * S, -0.036 * S], [0.01 * S, -0.036 * S]
    ], 0.028 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.12);
    const triggerGuard = makeMesh('bazooka_trigger_guard', triggerGuardGeo, matFrame);
    triggerGuard.position.set(0, 0.005 * S, 0);
    animGroup.add(triggerGuard);
    triggerGuardGeo.dispose();

    const triggerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0.032 * S, 0.048 * S], [0.056 * S, 0.048 * S], [0.068 * S, -0.008 * S], [0.048 * S, -0.014 * S]
    ], 0.014 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 2 }), 0.10);
    const triggerMesh = makeMesh('bazooka_trigger', triggerGeo, matTrim);
    animGroup.add(triggerMesh);
    triggerGeo.dispose();

    const bridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.095 * S, 0.24 * S, 0.016 * S, 2, 2.5));
    const bridgeMesh = makeMesh('bazooka_grip_bridge', bridgeGeo, matFrame);
    bridgeMesh.position.set(0, 0.082 * S, 0.045 * S);
    animGroup.add(bridgeMesh);
    bridgeGeo.dispose();

    // 2. Shoulder Rest Pad (rear underside, z < 0)
    const shoulderPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.048 * S, 0.18 * S, 0.016 * S, 2, 2.4));
    const shoulderPad = markNamedPart(makeMesh('bazooka_shoulder_pad', shoulderPadGeo, matRubber));
    shoulderPad.position.set(0, 0.058 * S, -0.155 * S);
    animGroup.add(shoulderPad);
    shoulderPadGeo.dispose();

    makeStrutBetween('bazooka_shoulder_strut_l', [0.042 * S, 0.072 * S, -0.16 * S], [0.055 * S, L.barrelY - L.recH * 0.35, -0.17 * S], 0.014 * S, matFrame, { embed: 0.018 * S, parent: animGroup });
    makeStrutBetween('bazooka_shoulder_strut_r', [-0.042 * S, 0.072 * S, -0.16 * S], [-0.055 * S, L.barrelY - L.recH * 0.35, -0.17 * S], 0.014 * S, matFrame, { embed: 0.018 * S, parent: animGroup });

    // 3. Heavy Mech Receiver Housing + Recessed Side Vents + Arched Carry Handle
    const recLen = L.recFrontZ - L.recRearZ;
    const recCenterZ = (L.recFrontZ + L.recRearZ) * 0.5;
    const recGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.recW, L.recH, recLen, 0.026 * S, 2, 2.55));
    const recMesh = markNamedPart(makeMesh('bazooka_receiver', recGeo, matArmor));
    recMesh.position.set(0, L.barrelY, recCenterZ);
    animGroup.add(recMesh);
    recGeo.dispose();

    const recCollarFrontGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.recW * 1.08, L.recH * 1.07, 0.068 * S, 0.018 * S, 2, 2.55));
    const recCollarFront = makeMesh('bazooka_receiver_collar_f', recCollarFrontGeo, matFrame);
    recCollarFront.position.set(0, L.barrelY, L.recFrontZ - 0.025 * S);
    animGroup.add(recCollarFront);
    recCollarFrontGeo.dispose();

    const recCollarRearGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.recW * 1.06, L.recH * 1.05, 0.062 * S, 0.016 * S, 2, 2.55));
    const recCollarRear = makeMesh('bazooka_receiver_collar_r', recCollarRearGeo, matFrame);
    recCollarRear.position.set(0, L.barrelY, L.recRearZ + 0.024 * S);
    animGroup.add(recCollarRear);
    recCollarRearGeo.dispose();

    // Recessed cooling bays on left (+x) and right (-x) flanks
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const ventGeo = bakeConvexEdgeHighlight(makeRecessedPanel(0.024 * S, L.recH * 0.44, recLen * 0.46, 0.014 * S, 0.014 * S, 0.005 * S, {
            face: sx > 0 ? '+x' : '-x'
        }), 0.12);
        const ventMesh = makeMesh(`bazooka_side_vent_${tag}`, ventGeo, matFrame);
        ventMesh.position.set(sx * (L.recW * 0.5 + 0.008 * S), L.barrelY - 0.012 * S, recCenterZ);
        animGroup.add(ventMesh);
        ventGeo.dispose();
    }

    // Top carry handle & rail arch (creates crisp negative-space silhouette)
    const handleTopY = L.barrelY + L.recH * 0.5 + 0.072 * S;
    const handleBaseY = L.barrelY + L.recH * 0.5 - 0.012 * S;
    const handleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [L.recRearZ + 0.05 * S, handleBaseY],
        [L.recRearZ + 0.10 * S, handleTopY],
        [L.recFrontZ - 0.06 * S, handleTopY],
        [L.recFrontZ - 0.01 * S, handleBaseY],
        [L.recFrontZ - 0.055 * S, handleBaseY],
        [L.recFrontZ - 0.088 * S, handleTopY - 0.026 * S],
        [L.recRearZ + 0.128 * S, handleTopY - 0.026 * S],
        [L.recRearZ + 0.095 * S, handleBaseY]
    ], 0.056 * S, 0.009 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.14);
    const handleMesh = markNamedPart(makeMesh('bazooka_carry_handle', handleGeo, matFrame));
    animGroup.add(handleMesh);
    handleGeo.dispose();

    const railStripGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.016 * S, 0.24 * S, 0.004 * S, 2, 2.5));
    const railStrip = makeMesh('bazooka_top_rail', railStripGeo, matSteel);
    railStrip.position.set(0, handleTopY + 0.008 * S, recCenterZ + 0.01 * S);
    animGroup.add(railStrip);
    railStripGeo.dispose();

    // Receiver stencil decal on unobstructed upper-left armor face
    const stencilMat = makeCanvasDecal('mat_bz_stencil', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#1C2026';
        ctx2d.fillRect(12, 16, w - 24, h - 32);
        ctx2d.fillStyle = pal.stripe;
        for (let i = 0; i < 6; i++) {
            ctx2d.beginPath();
            ctx2d.moveTo(22 + i * 44, h - 24);
            ctx2d.lineTo(44 + i * 44, h - 24);
            ctx2d.lineTo(60 + i * 44, h - 56);
            ctx2d.lineTo(38 + i * 44, h - 56);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#EEF4FA';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.fillText('HVY-04', 28, 72, w - 56);
        ctx2d.fillStyle = pal.stripe;
        ctx2d.font = 'bold 22px sans-serif';
        ctx2d.fillText('CAUTION // BACKBLAST', 28, 108, w - 56);
    }, { width: 512, height: 192, roughness: 0.32, metalness: 0.18 });
    mountSurfaceDecal('bazooka_receiver_stencil', recMesh, stencilMat, [0.22 * S, 0.082 * S], {
        face: '+x', offsetUV: [0, 0.042 * S], surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // 4. Rear Venturi Backblast Cone + 4 Stabilizer Fins (z < recRearZ)
    const venturiLen = L.recRearZ - L.venturiRearZ + 0.03 * S;
    const venturiProfile = [
        [0, 0.0],
        [L.rTube * 0.92, 0.0],
        [L.rTube * 0.96, venturiLen * 0.18],
        [L.rTube * 0.78, venturiLen * 0.36],
        [L.rVenturi * 0.96, venturiLen * 0.86],
        [L.rVenturi, venturiLen * 0.96],
        [L.rVenturi * 0.86, venturiLen],
        [L.rVenturi * 0.72, venturiLen * 0.72],
        [0, venturiLen * 0.48]
    ];
    const venturiGeo = bakeConvexEdgeHighlight(makeLatheProfile(venturiProfile, 24, null, 28), 0.14);
    venturiGeo.rotateX(-Math.PI * 0.5);
    const venturiMesh = markNamedPart(makeMesh('bazooka_venturi_bell', venturiGeo, matFrame));
    venturiMesh.position.set(0, L.barrelY, L.recRearZ + 0.025 * S);
    animGroup.add(venturiMesh);
    venturiGeo.dispose();

    const ventRingGeo = new THREE.TorusGeometry(L.rVenturi * 0.96, 0.013 * S, 8, 20);
    const ventRing = makeMesh('bazooka_venturi_rim', ventRingGeo, matTrim);
    ventRing.position.set(0, L.barrelY, L.venturiRearZ + 0.016 * S);
    animGroup.add(ventRing);
    ventRingGeo.dispose();

    const finGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0.0, 0.0], [0.14 * S, 0.012 * S], [0.17 * S, 0.056 * S], [0.03 * S, 0.044 * S]
    ], 0.018 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 2 }), 0.12);
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
        const fin = makeMesh(`bazooka_venturi_fin_${i + 1}`, finGeo, matArmor);
        fin.position.set(
            Math.cos(ang) * (L.rTube * 0.80),
            L.barrelY + Math.sin(ang) * (L.rTube * 0.80),
            L.venturiRearZ + 0.035 * S
        );
        fin.rotation.z = ang - Math.PI * 0.5;
        animGroup.add(fin);
    }
    finGeo.dispose();

    // 5. Asymmetric Energy Core Capacitor Pod (left upper shoulder, core_pivot)
    const coreAnchor = [L.recW * 0.5 + 0.022 * S, L.barrelY + L.recH * 0.28, L.recRearZ + 0.11 * S];
    const coreHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.072 * S, 0.11 * S, 0.012 * S, 2, 2.5));
    const coreHousing = makeMesh('bazooka_capacitor_housing', coreHousingGeo, matFrame);
    coreHousing.position.set(coreAnchor[0] - 0.016 * S, coreAnchor[1], coreAnchor[2]);
    animGroup.add(coreHousing);
    coreHousingGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [coreAnchor[0] + 0.012 * S, coreAnchor[1], coreAnchor[2]], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 22, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.028 * S, 0)));
    coreCrystalGeo.scale(0.85, 0.85, 1.45);
    corePivot.add(makeMesh('bazooka_energy_core', coreCrystalGeo, matCore, false));
    coreCrystalGeo.dispose();

    // 6. Forend Under-Rail & Offhand Tactical Foregrip (+Z ahead of grip)
    const foreRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.036 * S, 0.22 * S, 0.008 * S, 2, 2.5));
    const foreRail = makeMesh('bazooka_forend_rail', foreRailGeo, matFrame);
    foreRail.position.set(0, L.barrelY - L.rTube - 0.012 * S, L.foregripZ);
    animGroup.add(foreRail);
    foreRailGeo.dispose();

    const foreGripProfile = [
        [0, -0.068 * S], [0.026 * S, -0.068 * S], [0.030 * S, -0.054 * S],
        [0.022 * S, -0.042 * S], [0.024 * S, 0.025 * S], [0.029 * S, 0.055 * S],
        [0.032 * S, 0.072 * S], [0, 0.072 * S]
    ];
    const foreGripGeo = bakeConvexEdgeHighlight(makeLatheProfile(foreGripProfile, 16, null, 24), 0.10);
    const foreGrip = markNamedPart(makeMesh('bazooka_offhand_grip', foreGripGeo, matRubber));
    foreGrip.position.set(0, L.foregripY, L.foregripZ);
    animGroup.add(foreGrip);
    foreGripGeo.dispose();

    // 7. Recoil Slide Pivot (`-Z` prismatic recoil stroke) -> Launch Barrel + Muzzle Brake
    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_slide_pivot', animGroup, [0, L.barrelY, L.barrelStartZ], {
        role: 'recoil_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [-L.recoilStroke, 0] }, defaultOpenRatio: 0
    }));

    // Main stepped launch barrel (watertight recessed bore cavity, oriented +Z)
    const bLen = L.barrelLen;
    const barrelProfile = [
        [0, -0.04 * S],
        [L.rTube * 1.04, -0.04 * S],
        [L.rTube * 1.04, bLen * 0.22],
        [L.rTube * 0.94, bLen * 0.26],
        [L.rTube * 0.94, bLen * 0.72],
        [L.rTube * 1.06, bLen * 0.76],
        [L.rTube * 1.06, bLen * 0.90],
        [L.rTube * 0.98, bLen],
        [L.rBore * 0.92, bLen],
        [L.rBore * 0.86, bLen - 0.14 * S],
        [0, bLen - 0.14 * S]
    ];
    const barrelGeo = bakeConvexEdgeHighlight(makeLatheProfile(barrelProfile, 24, null, 28), 0.14);
    barrelGeo.rotateX(Math.PI * 0.5);
    const barrelMesh = markNamedPart(makeMesh('bazooka_launch_barrel', barrelGeo, matSteel));
    recoilPivot.add(barrelMesh);
    barrelGeo.dispose();

    // Barrel clamp collars + rivets
    const rivetGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
    for (const [idx, zFrac] of [0.34, 0.64].entries()) {
        const zPos = bLen * zFrac;
        const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rTube * 2.18, L.rTube * 2.18, 0.048 * S, 0.014 * S, 2, 2.55));
        const clampMesh = makeMesh(`bazooka_barrel_clamp_${idx + 1}`, clampGeo, matFrame);
        clampMesh.position.set(0, 0, zPos);
        recoilPivot.add(clampMesh);
        clampGeo.dispose();

        for (const sx of [-1, 1]) {
            const riv = makeMesh(`bazooka_clamp_rivet_${idx + 1}_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matTrim);
            riv.position.set(sx * (L.rTube * 1.09), 0, zPos);
            recoilPivot.add(riv);
        }
    }

    // Twin hydraulic recoil damper struts along lower barrel flanks
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        makeStrutBetween(
            `bazooka_recoil_rod_${tag}`,
            [sx * (L.rTube * 0.86), -L.rTube * 0.78, -0.02 * S],
            [sx * (L.rTube * 0.86), -L.rTube * 0.78, bLen * 0.64],
            0.014 * S, matSteel, { embed: 0.016 * S, parent: recoilPivot }
        );
    }

    // Chunky Armored Muzzle Brake (4 perimeter baffle cheeks, zero obstruction in +Z bore corridor)
    const mbZ = bLen + L.muzzleBrakeLen * 0.48;
    const mbCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rTube * 1.18, 0], [L.rTube * 1.24, 0.036 * S],
        [L.rBore * 1.05, 0.036 * S], [L.rBore * 1.05, 0.004 * S], [0, 0.004 * S]
    ], 20, null, 28), 0.14);
    mbCollarGeo.rotateX(Math.PI * 0.5);
    const mbCollar = makeMesh('bazooka_muzzle_collar', mbCollarGeo, matFrame);
    mbCollar.position.set(0, 0, bLen - 0.012 * S);
    recoilPivot.add(mbCollar);
    mbCollarGeo.dispose();

    const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.rTube * 1.38, L.muzzleBrakeLen, 0.009 * S, 2, 2.55));
    for (const sx of [-1, 1]) {
        const cheek = markNamedPart(makeMesh(`bazooka_muzzle_cheek_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matArmor));
        cheek.position.set(sx * (L.rBore + 0.026 * S), 0, mbZ);
        recoilPivot.add(cheek);

        const glowStripGeo = makeRoundedBox(0.010 * S, 0.016 * S, L.muzzleBrakeLen * 0.52, 0.003 * S, 2, 2.4);
        const glowStrip = makeMesh(`bazooka_muzzle_glow_${sx > 0 ? 'l' : 'r'}`, glowStripGeo, matCore, false);
        glowStrip.position.set(sx * (L.rBore + 0.042 * S), 0, mbZ);
        recoilPivot.add(glowStrip);
        glowStripGeo.dispose();
    }
    cheekGeo.dispose();

    const crownBridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rTube * 1.44, 0.028 * S, L.muzzleBrakeLen * 0.86, 0.007 * S, 2, 2.55));
    for (const sy of [-1, 1]) {
        const bridge = makeMesh(`bazooka_muzzle_bridge_${sy > 0 ? 't' : 'b'}`, crownBridgeGeo, matTrim);
        bridge.position.set(0, sy * (L.rBore + 0.024 * S), mbZ - 0.006 * S);
        recoilPivot.add(bridge);
    }
    crownBridgeGeo.dispose();

    // 8. Structure Knob Attachments: Heat Shield, Side Targeting Optic Pod, Rotary Rocket Drum
    if (L.hasHeatShield) {
        const shroudGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rTube * 1.56, 0.032 * S, bLen * 0.56, 0.009 * S, 2, 2.55));
        const shroud = markNamedPart(makeMesh('bazooka_heat_shield', shroudGeo, matArmor));
        shroud.position.set(0, L.rTube + 0.014 * S, bLen * 0.44);
        recoilPivot.add(shroud);
        shroudGeo.dispose();

        const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rTube * 1.72, 0.018 * S, 0.024 * S, 0.005 * S, 2, 2.5));
        for (let i = 0; i < 3; i++) {
            const rib = makeMesh(`bazooka_shroud_rib_${i + 1}`, ribGeo, matTrim);
            rib.position.set(0, L.rTube + 0.022 * S, bLen * (0.28 + i * 0.16));
            recoilPivot.add(rib);
        }
        ribGeo.dispose();
    }

    if (L.hasOptic) {
        const opticX = -(L.recW * 0.5 + 0.068 * S);
        const opticY = L.barrelY + L.recH * 0.30;
        const opticZ = recCenterZ + 0.04 * S;

        makeStrutBetween('bazooka_optic_arm', [-L.recW * 0.44, L.barrelY + L.recH * 0.22, opticZ], [opticX + 0.02 * S, opticY, opticZ], 0.022 * S, matFrame, { embed: 0.018 * S, parent: animGroup });

        const podGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.092 * S, 0.088 * S, 0.195 * S, 0.018 * S, 2, 2.55));
        const podMesh = markNamedPart(makeMesh('bazooka_optic_pod', podGeo, matArmor));
        podMesh.position.set(opticX, opticY, opticZ);
        animGroup.add(podMesh);
        podGeo.dispose();

        const lensBezelProfile = [
            [0, 0], [L.rOptic, 0], [L.rOptic * 1.04, 0.028 * S],
            [L.rOptic * 0.80, 0.032 * S], [L.rOptic * 0.72, 0.012 * S], [0, 0.012 * S]
        ];
        const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile(lensBezelProfile, 18, null, 24), 0.12);
        bezelGeo.rotateX(Math.PI * 0.5);
        const bezelMesh = makeMesh('bazooka_optic_bezel', bezelGeo, matFrame);
        bezelMesh.position.set(opticX, opticY, opticZ + 0.088 * S);
        animGroup.add(bezelMesh);
        bezelGeo.dispose();

        const lensGeo = new THREE.SphereGeometry(L.rOptic * 0.72, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.5);
        lensGeo.rotateX(Math.PI * 0.5);
        const lensMesh = makeMesh('bazooka_optic_lens', lensGeo, matGlass, false);
        lensMesh.position.set(opticX, opticY, opticZ + 0.098 * S);
        animGroup.add(lensMesh);
        lensGeo.dispose();

        const laserPipGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
        const laserPip = makeMesh('bazooka_optic_laser_pip', laserPipGeo, matCore, false);
        laserPip.position.set(opticX - 0.024 * S, opticY - 0.022 * S, opticZ + 0.096 * S);
        animGroup.add(laserPip);
        laserPipGeo.dispose();

        // Rear HUD telemetry screen on optic pod
        const hudMat = makeCanvasDecal('mat_bz_optic_hud', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#0D1824';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 6;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            ctx2d.beginPath();
            ctx2d.arc(w * 0.5, h * 0.48, w * 0.24, 0, Math.PI * 2);
            ctx2d.stroke();
            ctx2d.fillStyle = glowHex;
            ctx2d.font = 'bold 26px sans-serif';
            ctx2d.fillText('LOCK', w * 0.30, h * 0.88, w * 0.42);
        }, {
            width: 256, height: 256, roughness: 0.14, metalness: 0.10, transparent: false,
            emissive: glowHex, emissiveIntensity: nightMode ? 1.2 : 0.45,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.45,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.2, nightUseAccent: true
        });
        mountSurfaceDecal('bazooka_optic_screen', podMesh, hudMat, [0.056 * S, 0.054 * S], {
            face: '-z', surfaceOffset: 0.0045 * S, parent: animGroup
        });

        const antennaGeo = makeTaperedTube([
            [opticX - 0.012 * S, opticY + 0.036 * S, opticZ - 0.055 * S],
            [opticX - 0.020 * S, opticY + 0.115 * S, opticZ - 0.078 * S],
            [opticX - 0.026 * S, opticY + 0.175 * S, opticZ - 0.092 * S]
        ], [0.009 * S, 0.006 * S, 0.004 * S], 8, 8);
        animGroup.add(makeMesh('bazooka_optic_antenna', antennaGeo, matFrame));
        antennaGeo.dispose();
    }

    if (L.hasDrum) {
        const drumX = L.recW * 0.5 + L.drumThick * 0.5 + 0.024 * S;
        const drumY = L.barrelY - 0.038 * S;
        const drumZ = recCenterZ + 0.055 * S;

        const chuteGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.082 * S, 0.105 * S, 0.012 * S, 2, 2.5));
        const chuteMesh = makeMesh('bazooka_drum_chute', chuteGeo, matFrame);
        chuteMesh.position.set(L.recW * 0.5 + 0.006 * S, drumY + 0.012 * S, drumZ);
        animGroup.add(chuteMesh);
        chuteGeo.dispose();

        const halfD = L.drumThick * 0.5;
        const drumProfile = [
            [0, -halfD], [L.rDrum * 0.88, -halfD], [L.rDrum, -halfD * 0.72],
            [L.rDrum * 1.04, -halfD * 0.25], [L.rDrum * 1.04, halfD * 0.25],
            [L.rDrum, halfD * 0.72], [L.rDrum * 0.88, halfD], [0, halfD]
        ];
        const drumGeo = bakeConvexEdgeHighlight(makeLatheProfile(drumProfile, 22, null, 28), 0.14);
        drumGeo.rotateZ(-Math.PI * 0.5);
        const drumMesh = markNamedPart(makeMesh('bazooka_rocket_drum', drumGeo, matFrame));
        drumMesh.position.set(drumX, drumY, drumZ);
        animGroup.add(drumMesh);
        drumGeo.dispose();

        // 6 warhead cap pips around outer drum perimeter
        for (let i = 0; i < 6; i++) {
            const a = (i / 6) * Math.PI * 2;
            const pip = makeMesh(`bazooka_drum_pip_${i + 1}`, rivetGeo, matTrim);
            pip.position.set(drumX + halfD * 0.82, drumY + Math.sin(a) * L.rDrum * 0.66, drumZ + Math.cos(a) * L.rDrum * 0.66);
            animGroup.add(pip);
        }

        // Circular ammo counter dial on drum outer face
        const dialMat = makeCanvasDecal('mat_bz_drum_dial', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#20262E';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = pal.trim;
            ctx2d.lineWidth = 14;
            ctx2d.beginPath();
            ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
            ctx2d.stroke();
            ctx2d.fillStyle = glowHex;
            ctx2d.font = 'bold 88px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.fillText('06', w * 0.5, h * 0.62, w * 0.62);
        }, { width: 256, height: 256, roughness: 0.24, metalness: 0.20, clipCircle: true });
        mountSurfaceDecal('bazooka_drum_counter', drumMesh, dialMat, [L.rDrum * 1.12, L.rDrum * 1.12], {
            face: '+x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
        });
    }
    rivetGeo.dispose();

    // 9. Standard Sockets & Analytical Colliders
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('grip_offhand', animGroup, [0, L.foregripY, L.foregripZ], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('muzzle_fx', recoilPivot, [0, 0, L.barrelLen + L.muzzleBrakeLen], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addSocket('thruster_fx', animGroup, [0, L.barrelY, L.venturiRearZ], [0, Math.PI, 0], { accepts: ['vfx_thruster', 'vfx_muzzle'] });
    addSocket('optic_rail', animGroup, [0, handleTopY + 0.018 * S, recCenterZ + 0.01 * S], [0, 0, 0], { accepts: ['prop_small', 'tool'] });

    addCollider({
        name: 'col_bazooka_tube', type: 'capsule', axis: 'z', parentNode: animGroup,
        center: [0, L.barrelY, (L.venturiRearZ + muzzleZ) * 0.5],
        radius: L.rTube * 1.25, height: Math.max(0.4 * S, muzzleZ - L.venturiRearZ),
        layer: 'equipment'
    });
    addAutoCollider([gripRes.group, triggerGuard, foreGrip], {
        name: 'col_bazooka_grips', type: 'box', parentNode: animGroup, layer: 'equipment'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}