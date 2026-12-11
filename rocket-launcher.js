// Asset: rocket_launcher | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Chunky vinyl-chibi tactical shoulder-fired rocket launcher with prismatic recoil shroud,
// recessed warhead bell, venturi exhaust, targeting optic pod, and guidance core.

export const meta = {
    id: 'rocket_launcher',
    name: 'Chunky Tactical Rocket Launcher',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_ranged', 'two_handed', 'recoil_slide', 'energy_core'],
    sceneTags: ['weapon', 'ranged', 'firearm', 'rocket_launcher', 'scifi', 'tactical', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        barrelLength: { type: 'number', group: 'proportion', default: 0.96, min: 0.78, max: 1.18, step: 0.08 },
        tubeCaliber: { type: 'number', group: 'proportion', default: 0.14, min: 0.11, max: 0.18, step: 0.01 },
        attachmentStyle: { type: 'select', group: 'structure', default: 'tactical_optic', options: ['minimal_tube', 'tactical_optic', 'heavy_siege'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Vanguard Tactical', values: { rarity: 'legendary', accentColor: '', barrelLength: 0.96, tubeCaliber: 0.14, attachmentStyle: 'tactical_optic', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Tube', values: { rarity: 'rare', accentColor: '', barrelLength: 0.78, tubeCaliber: 0.11, attachmentStyle: 'minimal_tube', nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Siege Devastator', values: { rarity: 'legendary', accentColor: '', barrelLength: 1.18, tubeCaliber: 0.18, attachmentStyle: 'heavy_siege', nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Lock-On', values: { rarity: 'epic', accentColor: '#00E5FF', barrelLength: 1.02, tubeCaliber: 0.14, attachmentStyle: 'tactical_optic', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Heavy Bunker Buster', values: { rarity: 'epic', accentColor: '#FF9E2C', barrelLength: 0.90, tubeCaliber: 0.16, attachmentStyle: 'heavy_siege', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['guided_rocket_ammo', 'scifi_trooper_hero', 'tactical_ammo_crate', 'muzzle_blast_vfx'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal, makeStrutBetween,
        inferEquipmentRoleProfile, makeLatheProfile, makeRoundedBox, makeBeveledExtrude,
        makeRecessedPanel, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barrelLength = clamp(options.barrelLength, 0.78, 1.18, 0.96);
    const tubeCaliber = clamp(options.tubeCaliber, 0.11, 0.18, 0.14);
    const attachmentStyle = pick(options.attachmentStyle, ['minimal_tube', 'tactical_optic', 'heavy_siege'], 'tactical_optic');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, barrelLength, tubeCaliber, attachmentStyle, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { body: '#4E6B52', metal: '#434B56', trim: '#9BA6B4', grip: '#2C3138', warhead: '#C93B4B', glow: '#2F81F7' },
        epic: { body: '#3B4A68', metal: '#353C48', trim: '#B492E8', grip: '#252932', warhead: '#E05A47', glow: '#00E5FF' },
        legendary: { body: '#4A6847', metal: '#3A414A', trim: '#D4A24C', grip: '#2B2F36', warhead: '#C93B4B', glow: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const hasOptic = attachmentStyle !== 'minimal_tube';
    const hasHeavySiege = attachmentStyle === 'heavy_siege';

    const tubeLen = barrelLength * S;
    const rTube = tubeCaliber * 0.5 * S;
    const tubeY = (0.095 + tubeCaliber * 0.52) * S;
    const tubeRearZ = -tubeLen * 0.46;
    const tubeFrontZ = tubeLen * 0.54;
    const bellLen = 0.14 * S;
    const ventLen = 0.17 * S;

    const L = strictLayout({
        S,
        tubeLen,
        rTube,
        rBell: rTube * 1.48,
        rExhaust: rTube * 1.42,
        tubeY,
        tubeRearZ,
        tubeFrontZ,
        bellLen,
        ventLen,
        muzzleZ: tubeFrontZ + bellLen,
        exhaustZ: tubeRearZ - ventLen,
        recW: rTube * 2.38,
        recH: rTube * 1.72,
        recD: tubeLen * 0.34,
        recZ: 0.04 * S,
        recoilBaseZ: tubeFrontZ - tubeLen * 0.24,
        recoilLen: tubeLen * 0.26,
        recoilStroke: 0.065 * S,
        foregripZ: Math.min(tubeFrontZ - 0.12 * S, 0.27 * S),
        gripH: 0.135 * S,
        rGrip: 0.026 * S,
        rScope: 0.036 * S,
        hasOptic: hasOptic ? 1 : 0,
        hasHeavySiege: hasHeavySiege ? 1 : 0
    });

    const matBody = makeMat('mat_rl_body', 'primary_surface', {
        color: pal.body, roughness: 0.46, metalness: 0.12, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matMetal = makeMat('mat_rl_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90, weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_rl_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.24, metalness: 0.54, hdrMetalness: 0.88
    });
    const matGrip = makeMat('mat_rl_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.84, metalness: 0.02, microKind: 'knurled_grip'
    });
    const matWarhead = makeMat('mat_rl_warhead', 'cloth_accent', {
        color: pal.warhead, roughness: 0.38, metalness: 0.14
    });
    const matGlass = makeMat('mat_rl_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.22, transparent: true, opacity: 0.58, depthWrite: false, side: THREE.FrontSide
    });
    const matCore = makeMat('mat_rl_core', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35, nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_rl_body) matByName.mat_rl_body.color.set(p.body);
        if (matByName.mat_rl_metal) matByName.mat_rl_metal.color.set(p.metal);
        if (matByName.mat_rl_trim) matByName.mat_rl_trim.color.set(p.trim);
        if (matByName.mat_rl_warhead) matByName.mat_rl_warhead.color.set(p.warhead);
        if (matByName.mat_rl_core) {
            matByName.mat_rl_core.color.set(g);
            setDayEmissive(matByName.mat_rl_core, g, 0.35);
            setNightEmissive(matByName.mat_rl_core, g, 1.45);
        }
    });

    const tubeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rTube * 0.94, 0],
        [L.rTube * 1.0, L.tubeLen * 0.06],
        [L.rTube * 1.04, L.tubeLen * 0.28],
        [L.rTube * 1.04, L.tubeLen * 0.72],
        [L.rTube * 0.98, L.tubeLen * 0.94],
        [L.rTube * 0.92, L.tubeLen],
        [0, L.tubeLen]
    ], 20), 0.12);
    const tubeMesh = markNamedPart(makeMesh('launcher_tube_inner', tubeGeo, matBody));
    tubeMesh.rotation.x = Math.PI * 0.5;
    tubeMesh.position.set(0, L.tubeY, L.tubeRearZ);
    animGroup.add(tubeMesh);
    tubeGeo.dispose();

    const bellGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rTube * 1.08, 0],
        [L.rTube * 1.16, L.bellLen * 0.24],
        [L.rBell * 0.94, L.bellLen * 0.56],
        [L.rBell, L.bellLen * 0.86],
        [L.rBell * 0.95, L.bellLen],
        [L.rTube * 0.84, L.bellLen],
        [L.rTube * 0.78, L.bellLen * 0.34],
        [0, L.bellLen * 0.34]
    ], 20), 0.15);
    const bellMesh = markNamedPart(makeMesh('launcher_muzzle_bell', bellGeo, matMetal));
    bellMesh.rotation.x = Math.PI * 0.5;
    bellMesh.position.set(0, L.tubeY, L.tubeFrontZ - 0.012 * S);
    animGroup.add(bellMesh);
    bellGeo.dispose();

    const warheadLen = L.bellLen * 0.62;
    const warheadGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rTube * 0.70, 0],
        [L.rTube * 0.66, warheadLen * 0.36],
        [L.rTube * 0.42, warheadLen * 0.74],
        [L.rTube * 0.16, warheadLen * 0.94],
        [0, warheadLen]
    ], 16), 0.12);
    const warheadMesh = markNamedPart(makeMesh('launcher_warhead_nose', warheadGeo, matWarhead));
    warheadMesh.rotation.x = Math.PI * 0.5;
    warheadMesh.position.set(0, L.tubeY, L.tubeFrontZ + L.bellLen * 0.26);
    animGroup.add(warheadMesh);
    warheadGeo.dispose();

    const fuseGeo = makeLatheProfile([
        [0, 0], [L.rTube * 0.20, 0], [L.rTube * 0.16, 0.018 * S], [0, 0.022 * S]
    ], 12);
    const fuseMesh = makeMesh('launcher_warhead_fuse', fuseGeo, matTrim);
    fuseMesh.rotation.x = Math.PI * 0.5;
    fuseMesh.position.set(0, L.tubeY, L.tubeFrontZ + L.bellLen * 0.26 + warheadLen - 0.008 * S);
    animGroup.add(fuseMesh);
    fuseGeo.dispose();

    const ventGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rTube * 1.06, 0],
        [L.rTube * 0.88, L.ventLen * 0.28],
        [L.rExhaust * 0.96, L.ventLen * 0.82],
        [L.rExhaust, L.ventLen],
        [L.rExhaust * 0.80, L.ventLen],
        [L.rTube * 0.68, L.ventLen * 0.30],
        [0, L.ventLen * 0.30]
    ], 20), 0.14);
    const ventMesh = markNamedPart(makeMesh('launcher_exhaust_venturi', ventGeo, matMetal));
    ventMesh.rotation.x = -Math.PI * 0.5;
    ventMesh.position.set(0, L.tubeY, L.tubeRearZ + 0.012 * S);
    animGroup.add(ventMesh);
    ventGeo.dispose();

    const ventBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rExhaust * 1.04, 0], [L.rExhaust * 1.04, 0.026 * S], [0, 0.026 * S]
    ], 18), 0.12);
    const ventBand = makeMesh('launcher_exhaust_collar', ventBandGeo, matTrim);
    ventBand.rotation.x = -Math.PI * 0.5;
    ventBand.position.set(0, L.tubeY, L.tubeRearZ - L.ventLen * 0.66);
    animGroup.add(ventBand);
    ventBandGeo.dispose();

    const recGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.recW, L.recH, L.recD, 0.020 * S, 2, 2.5), 0.13);
    const recMesh = markNamedPart(makeMesh('launcher_receiver', recGeo, matMetal));
    recMesh.position.set(0, L.tubeY - 0.016 * S, L.recZ);
    animGroup.add(recMesh);
    recGeo.dispose();

    const ventPanelW = 0.024 * S;
    const ventPanelH = L.recH * 0.54;
    const ventPanelD = L.recD * 0.44;
    for (const sx of [-1, 1]) {
        const upAxis = sx > 0 ? '+x' : '-x';
        const vpGeo = makeRecessedPanel(ventPanelW, ventPanelH, ventPanelD, 0.010 * S, 0.012 * S, 0.004 * S, { upAxis });
        const vpMesh = makeMesh(`launcher_vent_${sx > 0 ? 'l' : 'r'}`, vpGeo, matGrip);
        vpMesh.position.set(sx * (L.recW * 0.5 + 0.008 * S), L.tubeY - 0.016 * S, L.recZ - L.recD * 0.18);
        animGroup.add(vpMesh);
        vpGeo.dispose();
    }

    const plateW = 0.018 * S;
    const plateH = L.recH * 0.56;
    const plateD = L.recD * 0.36;
    const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(plateW, plateH, plateD, 0.005 * S, 2, 2.4));
    const decalMat = makeCanvasDecal('mat_rl_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.body;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.trim;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = pal.trim;
        for (let i = 0; i < 5; i++) {
            ctx2d.beginPath();
            ctx2d.moveTo(24 + i * 48, h - 22);
            ctx2d.lineTo(48 + i * 48, h - 22);
            ctx2d.lineTo(64 + i * 48, h - 54);
            ctx2d.lineTo(40 + i * 48, h - 54);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('MK-IV', w * 0.5, h * 0.36, w - 48);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.fillText('ARMED', w * 0.5, h * 0.58, w - 48);
    }, { width: 256, height: 256, roughness: 0.34, metalness: 0.20 });

    for (const sx of [-1, 1]) {
        const plate = makeMesh(`launcher_plate_${sx > 0 ? 'l' : 'r'}`, plateGeo, matBody);
        plate.position.set(sx * (L.recW * 0.5 + 0.005 * S), L.tubeY - 0.012 * S, L.recZ + L.recD * 0.24);
        animGroup.add(plate);
        mountSurfaceDecal(`launcher_decal_${sx > 0 ? 'l' : 'r'}`, plate, decalMat, [plateD * 0.82, plateH * 0.80], {
            face: sx > 0 ? '+x' : '-x', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: animGroup
        });
    }
    plateGeo.dispose();

    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_slide_pivot', animGroup, [0, L.tubeY, L.recoilBaseZ], {
        role: 'recoil_slide', kind: 'prismatic_slide', order: 'XYZ', axes: ['z'],
        limitsMeters: { z: [-L.recoilStroke, 0] }, defaultOpenRatio: 0
    }));
    const recoilOffset = makeOffsetGroup(recoilPivot, 'recoil_slide_offset', [0, 0, 0], [0, 0, 0]);

    const shroudGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -L.recoilLen * 0.5],
        [L.rTube * 1.16, -L.recoilLen * 0.5],
        [L.rTube * 1.24, -L.recoilLen * 0.36],
        [L.rTube * 1.24, L.recoilLen * 0.36],
        [L.rTube * 1.16, L.recoilLen * 0.5],
        [0, L.recoilLen * 0.5]
    ], 16), 0.13);
    const shroudMesh = markNamedPart(makeMesh('recoil_shroud', shroudGeo, matBody));
    shroudMesh.rotation.x = Math.PI * 0.5;
    recoilOffset.add(shroudMesh);
    shroudGeo.dispose();

    const clampRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.016 * S], [L.rTube * 1.32, -0.016 * S], [L.rTube * 1.32, 0.016 * S], [0, 0.016 * S]
    ], 16), 0.14);
    for (const [idx, rz] of [-L.recoilLen * 0.36, L.recoilLen * 0.36].entries()) {
        const ring = makeMesh(`recoil_ring_${idx}`, clampRingGeo, matTrim);
        ring.rotation.x = Math.PI * 0.5;
        ring.position.set(0, 0, rz);
        recoilOffset.add(ring);
    }
    clampRingGeo.dispose();

    const bandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.018 * S], [L.rTube * 1.20, -0.018 * S], [L.rTube * 1.20, 0.018 * S], [0, 0.018 * S]
    ], 16), 0.12);
    for (const [idx, bz] of [L.tubeRearZ + 0.08 * S, L.tubeFrontZ - 0.04 * S].entries()) {
        const band = makeMesh(`launcher_band_${idx}`, bandGeo, matTrim);
        band.rotation.x = Math.PI * 0.5;
        band.position.set(0, L.tubeY, bz);
        animGroup.add(band);
    }
    bandGeo.dispose();

    const gripGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -L.gripH * 0.52],
        [L.rGrip * 1.12, -L.gripH * 0.50],
        [L.rGrip * 0.96, -L.gripH * 0.18],
        [L.rGrip * 1.08, L.gripH * 0.16],
        [L.rGrip * 1.02, L.gripH * 0.52],
        [0, L.gripH * 0.56]
    ], 14, [0.86, 1.0, 1.18]), 0.10);
    const gripMesh = markNamedPart(makeMesh('launcher_grip_main', gripGeo, matGrip));
    gripMesh.position.set(0, 0.008 * S, 0);
    gripMesh.rotation.x = 0.22;
    animGroup.add(gripMesh);
    gripGeo.dispose();

    const gripBridge = makeStrutBetween('launcher_grip_bridge', [0, 0.055 * S, 0.01 * S], [0, L.tubeY - L.rTube * 0.4, 0.018 * S], [0.022 * S, 0.028 * S], matMetal, { embed: 0.015 * S, parent: animGroup });
    markNamedPart(gripBridge);

    const gripCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rGrip * 2.1, 0.026 * S, L.rGrip * 2.5, 0.007 * S, 2, 2.4));
    const gripCap = makeMesh('launcher_grip_cap', gripCapGeo, matTrim);
    gripCap.position.set(0, -L.gripH * 0.52, -0.014 * S);
    gripCap.rotation.x = 0.22;
    animGroup.add(gripCap);
    gripCapGeo.dispose();

    const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.010 * S, 0.058 * S], [0.072 * S, 0.058 * S], [0.076 * S, -0.012 * S],
        [0.010 * S, -0.022 * S], [0.006 * S, -0.006 * S], [0.056 * S, 0.002 * S],
        [0.054 * S, 0.042 * S], [-0.010 * S, 0.042 * S]
    ], 0.026 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 2 }), 0.12);
    const triggerGuard = makeMesh('launcher_trigger_guard', guardGeo, matMetal);
    triggerGuard.position.set(0, 0.018 * S, 0.008 * S);
    animGroup.add(triggerGuard);
    guardGeo.dispose();

    const trigGeo = makeRoundedBox(0.012 * S, 0.036 * S, 0.014 * S, 0.004 * S, 2, 2.3);
    const trigger = makeMesh('launcher_trigger', trigGeo, matTrim);
    trigger.position.set(0, 0.034 * S, 0.040 * S);
    trigger.rotation.x = -0.32;
    animGroup.add(trigger);
    trigGeo.dispose();

    const foregripGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.056 * S], [L.rGrip * 1.05, -0.052 * S], [L.rGrip * 0.92, 0],
        [L.rGrip * 1.12, 0.052 * S], [0, 0.058 * S]
    ], 14), 0.10);
    const foregrip = markNamedPart(makeMesh('launcher_foregrip', foregripGeo, matGrip));
    foregrip.position.set(0, 0.012 * S, L.foregripZ);
    foregrip.rotation.x = -0.14;
    animGroup.add(foregrip);
    foregripGeo.dispose();

    makeStrutBetween('launcher_foregrip_mount', [0, 0.052 * S, L.foregripZ], [0, L.tubeY - L.rTube * 0.5, L.foregripZ], [0.022 * S, 0.026 * S], matMetal, { embed: 0.015 * S, parent: animGroup });

    const padGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rTube * 1.62, 0.044 * S, 0.16 * S, 0.014 * S, 2, 2.5));
    const shoulderPad = markNamedPart(makeMesh('launcher_shoulder_pad', padGeo, matGrip));
    shoulderPad.position.set(0, L.tubeY - L.rTube - 0.026 * S, -0.19 * S);
    animGroup.add(shoulderPad);
    padGeo.dispose();

    makeStrutBetween('launcher_shoulder_bracket', [0, L.tubeY - L.rTube - 0.016 * S, -0.19 * S], [0, L.tubeY - L.rTube * 0.5, -0.19 * S], [0.024 * S, 0.028 * S], matMetal, { embed: 0.014 * S, parent: animGroup });

    const sightGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.020 * S, 0], [0.020 * S, 0], [0.014 * S, 0.052 * S], [-0.014 * S, 0.052 * S]
    ], 0.036 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 2 }), 0.12);
    const sightF = makeMesh('launcher_sight_f', sightGeo, matMetal);
    sightF.position.set(0, L.tubeY + L.rTube * 0.92, L.tubeFrontZ - 0.04 * S);
    animGroup.add(sightF);
    const sightB = makeMesh('launcher_sight_b', sightGeo, matMetal);
    sightB.position.set(0, L.tubeY + L.rTube * 0.92, L.tubeRearZ + 0.11 * S);
    animGroup.add(sightB);
    sightGeo.dispose();

    const coreBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.072 * S, 0.072 * S, 0.010 * S, 2, 2.4));
    const coreBezel = makeMesh('launcher_core_bezel', coreBezelGeo, matMetal);
    coreBezel.position.set(-(L.recW * 0.5 + 0.012 * S), L.tubeY + 0.042 * S, L.recZ - 0.02 * S);
    animGroup.add(coreBezel);
    coreBezelGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [-(L.recW * 0.5 + 0.026 * S), L.tubeY + 0.042 * S, L.recZ - 0.02 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['x'],
        idleMotion: { spinRpm: 18, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0)));
    corePivot.add(makeMesh('launcher_core_gem', gemGeo, matCore, false));
    gemGeo.dispose();

    const rivGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const riv = makeMesh(`launcher_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivGeo, matTrim);
            riv.position.set(sx * (L.recW * 0.50), L.tubeY + L.recH * 0.34, L.recZ + sz * (L.recD * 0.36));
            animGroup.add(riv);
        }
    }
    rivGeo.dispose();

    if (hasOptic) {
        const opticX = L.recW * 0.5 + 0.056 * S;
        const opticY = L.tubeY + 0.048 * S;
        const opticZ = L.recZ + 0.02 * S;

        makeStrutBetween('optic_arm_f', [L.recW * 0.42, L.tubeY + 0.018 * S, opticZ + 0.045 * S], [opticX, opticY, opticZ + 0.045 * S], 0.016 * S, matMetal, { embed: 0.014 * S, parent: animGroup });
        makeStrutBetween('optic_arm_b', [L.recW * 0.42, L.tubeY + 0.018 * S, opticZ - 0.045 * S], [opticX, opticY, opticZ - 0.045 * S], 0.016 * S, matMetal, { embed: 0.014 * S, parent: animGroup });

        const scopeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.105 * S],
            [L.rScope * 0.88, -0.105 * S],
            [L.rScope * 0.96, -0.070 * S],
            [L.rScope * 0.86, 0.020 * S],
            [L.rScope * 1.18, 0.068 * S],
            [L.rScope * 1.18, 0.110 * S],
            [L.rScope * 0.96, 0.110 * S],
            [L.rScope * 0.92, 0.088 * S],
            [0, 0.088 * S]
        ], 16), 0.14);
        const scopeMesh = markNamedPart(makeMesh('launcher_optic_pod', scopeGeo, matMetal));
        scopeMesh.rotation.x = Math.PI * 0.5;
        scopeMesh.position.set(opticX, opticY, opticZ);
        animGroup.add(scopeMesh);
        scopeGeo.dispose();

        const lensGeo = makeLatheProfile([[0, 0], [L.rScope * 0.90, 0], [L.rScope * 0.84, 0.008 * S], [0, 0.010 * S]], 14);
        const lensF = makeMesh('optic_lens_f', lensGeo, matGlass, false);
        lensF.rotation.x = Math.PI * 0.5;
        lensF.position.set(opticX, opticY, opticZ + 0.090 * S);
        animGroup.add(lensF);
        lensGeo.dispose();

        const dialGeo = makeLatheProfile([[0, 0], [0.016 * S, 0], [0.016 * S, 0.018 * S], [0, 0.018 * S]], 10);
        const dialTop = makeMesh('optic_dial_top', dialGeo, matTrim);
        dialTop.position.set(opticX, opticY + L.rScope * 0.86, opticZ);
        animGroup.add(dialTop);
        dialGeo.dispose();

        const handleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-0.12 * S, 0], [0.12 * S, 0], [0.095 * S, 0.068 * S], [-0.095 * S, 0.068 * S]
        ], 0.036 * S, 0.006 * S, {
            axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2,
            holes: [[[-0.072 * S, 0.016 * S], [0.072 * S, 0.016 * S], [0.058 * S, 0.048 * S], [-0.058 * S, 0.048 * S]]]
        }), 0.13);
        const handleMesh = markNamedPart(makeMesh('launcher_carry_handle', handleGeo, matMetal));
        handleMesh.position.set(0, L.tubeY + L.rTube * 0.92, L.recZ);
        animGroup.add(handleMesh);
        handleGeo.dispose();
    }

    if (hasHeavySiege) {
        const wingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-0.068 * S, -0.052 * S], [0.058 * S, -0.038 * S], [0.076 * S, 0.036 * S], [-0.048 * S, 0.056 * S]
        ], 0.022 * S, 0.006 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.14);
        for (const sx of [-1, 1]) {
            const wing = markNamedPart(makeMesh(`siege_blast_wing_${sx > 0 ? 'l' : 'r'}`, wingGeo, matBody));
            wing.position.set(sx * (L.rBell * 0.94), L.tubeY, L.tubeFrontZ + 0.024 * S);
            wing.rotation.y = sx * 0.24;
            animGroup.add(wing);
            makeStrutBetween(`siege_wing_strut_${sx > 0 ? 'l' : 'r'}`, [sx * L.rTube * 0.85, L.tubeY, L.tubeFrontZ + 0.024 * S], [sx * L.rBell * 0.92, L.tubeY, L.tubeFrontZ + 0.024 * S], 0.016 * S, matTrim, { embed: 0.014 * S, parent: animGroup });
        }
        wingGeo.dispose();

        const podGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.11 * S], [0.038 * S, -0.11 * S], [0.044 * S, -0.08 * S],
            [0.044 * S, 0.08 * S], [0.038 * S, 0.11 * S], [0, 0.11 * S]
        ], 14), 0.13);
        const ammoPod = markNamedPart(makeMesh('siege_side_canister', podGeo, matWarhead));
        ammoPod.rotation.x = Math.PI * 0.5;
        ammoPod.position.set(-(L.recW * 0.5 + 0.048 * S), L.tubeY - 0.028 * S, L.recZ - 0.04 * S);
        animGroup.add(ammoPod);
        podGeo.dispose();

        makeStrutBetween('siege_canister_clamp', [-L.recW * 0.42, L.tubeY - 0.028 * S, L.recZ - 0.04 * S], [-(L.recW * 0.5 + 0.044 * S), L.tubeY - 0.028 * S, L.recZ - 0.04 * S], 0.018 * S, matTrim, { embed: 0.014 * S, parent: animGroup });
    }

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('grip_offhand', animGroup, [0, 0.012 * S, L.foregripZ], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('muzzle_fx', animGroup, [0, L.tubeY, L.muzzleZ + 0.012 * S], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addSocket('thruster_fx', animGroup, [0, L.tubeY, L.exhaustZ - 0.012 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });
    if (hasOptic) {
        addSocket('optic_rail', animGroup, [0, L.tubeY + L.rTube * 0.92 + 0.072 * S, L.recZ], [0, 0, 0], { accepts: ['prop_small', 'tool'] });
    }

    addAutoCollider([tubeMesh, bellMesh, ventMesh, recMesh], { name: 'col_launcher_tube', type: 'capsule', axis: 'z', parentNode: animGroup, layer: 'equipment' });
    addAutoCollider([gripMesh, foregrip, triggerGuard], { name: 'col_launcher_grips', type: 'box', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}