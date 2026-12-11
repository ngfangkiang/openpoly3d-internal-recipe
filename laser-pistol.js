// Asset: laser_pistol | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Role: Sci-Fi Trooper Sidearm | Archetype: handheld_weapon | Rig: handheld_showcase
// Anatomy: Angled Ergonomic Grip + Prismatic Recoil Slide + Exposed Core Bay + Unobstructed +Z Coaxial Emitter

export const meta = {
    id: 'laser_pistol',
    name: 'Pulse Laser Pistol',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.36, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_ranged', 'energy_core', 'prismatic_recoil'],
    sceneTags: ['weapon', 'pistol', 'laser', 'scifi', 'trooper', 'sidearm', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        barrelLength: { type: 'number', group: 'proportion', default: 0.24, min: 0.16, max: 0.34, step: 0.03 },
        receiverHeight: { type: 'number', group: 'proportion', default: 0.105, min: 0.088, max: 0.125, step: 0.009 },
        attachmentStyle: { type: 'select', group: 'structure', default: 'holo_reflex', options: ['iron_sights', 'holo_reflex', 'tactical_full'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Vanguard Pulse Sidearm', values: { rarity: 'legendary', accentColor: '', barrelLength: 0.24, receiverHeight: 0.105, attachmentStyle: 'holo_reflex', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Officer Blaster', values: { rarity: 'rare', accentColor: '', barrelLength: 0.16, receiverHeight: 0.088, attachmentStyle: 'iron_sights', nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Heavy Spec-Ops Cannon', values: { rarity: 'legendary', accentColor: '', barrelLength: 0.34, receiverHeight: 0.125, attachmentStyle: 'tactical_full', nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Overcharged Neon Pulse', values: { rarity: 'epic', accentColor: '#00E5FF', barrelLength: 0.27, receiverHeight: 0.105, attachmentStyle: 'holo_reflex', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Breacher Tactical Rig', values: { rarity: 'epic', accentColor: '#FF9E2C', barrelLength: 0.21, receiverHeight: 0.118, attachmentStyle: 'tactical_full', nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['plasma_carbine_rifle', 'tactical_holo_visor', 'energy_cell_pack', 'cyber_trooper_hero'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        makeMat, makeMesh, mountPivotAtLocal,
        inferEquipmentRoleProfile,
        makeBeveledExtrude, makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barrelLength = clamp(options.barrelLength, 0.16, 0.34, 0.24);
    const receiverHeight = clamp(options.receiverHeight, 0.088, 0.125, 0.105);
    const attachmentStyle = pick(options.attachmentStyle, ['iron_sights', 'holo_reflex', 'tactical_full'], 'holo_reflex');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, barrelLength, receiverHeight, attachmentStyle, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { body: '#D4DCE6', frame: '#343B46', trim: '#8FA2B8', grip: '#2A2F38', glow: '#00E5FF', glass: '#8FD3F4' },
        epic: { body: '#525C7A', frame: '#292E38', trim: '#9B72CF', grip: '#242730', glow: '#FF3B6B', glass: '#A8D8FF' },
        legendary: { body: '#E6E2D8', frame: '#323844', trim: '#D4A24C', grip: '#2B2F36', glow: '#00E5FF', glass: '#8FD3F4' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const frameTopY = (0.048 + receiverHeight * 0.44) * S;
    const slideH = receiverHeight * 0.56 * S;
    const slideY = frameTopY + slideH * 0.42;
    const barrelY = frameTopY + slideH * 0.38;
    const barrelStartZ = 0.068 * S;
    const barrelLen = barrelLength * S;
    const muzzleZ = barrelStartZ + barrelLen;

    const L = strictLayout({
        S,
        gripW: 0.046 * S,
        gripH: 0.145 * S,
        frameW: 0.056 * S,
        frameH: receiverHeight * 0.46 * S,
        frameY: (0.048 + receiverHeight * 0.22) * S,
        frameRearZ: -0.078 * S,
        frameFrontZ: barrelStartZ + barrelLen * 0.52,
        slideW: 0.064 * S,
        slideH,
        slideY,
        slideRearZ: -0.088 * S,
        slideFrontZ: barrelStartZ + barrelLen * 0.38,
        recoilStroke: 0.042 * S,
        coreZ: 0.032 * S,
        rCore: 0.020 * S,
        barrelY,
        barrelStartZ,
        barrelLen,
        muzzleZ,
        rBarrel: 0.017 * S,
        rMuzzle: 0.023 * S,
        topRailY: slideY + slideH * 0.5 + 0.012 * S,
        opticZ: -0.008 * S,
        underRailY: (0.048 + receiverHeight * 0.22) * S - receiverHeight * 0.23 * S - 0.008 * S,
        underZ: barrelStartZ + barrelLen * 0.30,
        rRivet: 0.0055 * S,
        rPodLens: 0.011 * S
    });

    const matBody = makeMat('mat_pistol_body', 'primary_surface', {
        color: pal.body, roughness: 0.34, metalness: 0.28, hdrMetalness: 0.65,
        weathering: roleProfile.weatheringPreset
    });
    const matFrame = makeMat('mat_pistol_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.40, metalness: 0.52, hdrMetalness: 0.84
    });
    const matTrim = makeMat('mat_pistol_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGrip = makeMat('mat_pistol_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.84, metalness: 0.02, microKind: 'knurled_grip'
    });
    const matGlass = makeMat('mat_pistol_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.38, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_pistol_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.45,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.45,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pistol_body) matByName.mat_pistol_body.color.set(p.body);
        if (matByName.mat_pistol_frame) matByName.mat_pistol_frame.color.set(p.frame);
        if (matByName.mat_pistol_trim) matByName.mat_pistol_trim.color.set(p.trim);
        if (matByName.mat_pistol_grip) matByName.mat_pistol_grip.color.set(p.grip);
        if (matByName.mat_pistol_glow) {
            matByName.mat_pistol_glow.color.set(g);
            setDayEmissive(matByName.mat_pistol_glow, g, 0.45);
            setNightEmissive(matByName.mat_pistol_glow, g, 1.55);
        }
    });

    // ---- Layer 1: Angled Ergonomic Grip, Energy Cell & Trigger Assembly (Centered on [0,0,0]) ----
    const gripProfile = [
        [-0.044 * S, -0.102 * S],
        [0.014 * S, -0.095 * S],
        [0.030 * S, -0.032 * S],
        [0.034 * S, 0.032 * S],
        [0.022 * S, 0.062 * S],
        [-0.036 * S, 0.062 * S],
        [-0.048 * S, 0.028 * S],
        [-0.034 * S, -0.022 * S]
    ];
    const gripCoreGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(gripProfile, L.gripW, 0.008 * S, {
        axis: 'x', cornerRadius: 0.009 * S, bevelSegments: 2
    }), 0.12);
    animGroup.add(markNamedPart(makeMesh('pistol_grip_core', gripCoreGeo, matFrame)));
    gripCoreGeo.dispose();

    const gripPanelProfile = [
        [-0.034 * S, -0.086 * S],
        [0.008 * S, -0.080 * S],
        [0.022 * S, -0.024 * S],
        [0.024 * S, 0.026 * S],
        [-0.024 * S, 0.026 * S],
        [-0.028 * S, -0.024 * S]
    ];
    const gripPanelGeo = makeBeveledExtrude(gripPanelProfile, 0.010 * S, 0.003 * S, {
        axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2
    });
    for (const sx of [-1, 1]) {
        const sidePanel = makeMesh(`pistol_grip_panel_${sx > 0 ? 'l' : 'r'}`, gripPanelGeo, matGrip);
        sidePanel.position.set(sx * (L.gripW * 0.5 + 0.002 * S), 0, 0);
        animGroup.add(sidePanel);
    }
    gripPanelGeo.dispose();

    const magwellGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.gripW * 1.18, 0.022 * S, 0.072 * S, 0.006 * S, 2, 2.45));
    const magwell = makeMesh('pistol_magwell_collar', magwellGeo, matTrim);
    magwell.position.set(0, -0.102 * S, -0.016 * S);
    magwell.rotation.x = 0.14;
    animGroup.add(magwell);
    magwellGeo.dispose();

    const batteryGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.gripW * 0.94, 0.030 * S, 0.062 * S, 0.007 * S, 2, 2.5));
    const batteryPack = markNamedPart(makeMesh('pistol_energy_cell', batteryGeo, matBody));
    batteryPack.position.set(0, -0.118 * S, -0.018 * S);
    batteryPack.rotation.x = 0.14;
    animGroup.add(batteryPack);
    batteryGeo.dispose();

    const battLedGeo = makeRoundedBox(L.gripW * 0.62, 0.008 * S, 0.010 * S, 0.002 * S, 1, 2.2);
    const battLed = makeMesh('pistol_cell_indicator', battLedGeo, matGlow, false);
    battLed.position.set(0, -0.118 * S, 0.013 * S);
    battLed.rotation.x = 0.14;
    animGroup.add(battLed);
    battLedGeo.dispose();

    const guardProfile = [
        [0.018 * S, 0.056 * S],
        [0.098 * S, 0.056 * S],
        [0.094 * S, 0.012 * S],
        [0.022 * S, 0.008 * S],
        [0.022 * S, 0.020 * S],
        [0.082 * S, 0.022 * S],
        [0.084 * S, 0.044 * S],
        [0.018 * S, 0.044 * S]
    ];
    const triggerGuardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(guardProfile, 0.022 * S, 0.004 * S, {
        axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 2
    }), 0.12);
    animGroup.add(markNamedPart(makeMesh('pistol_trigger_guard', triggerGuardGeo, matFrame)));
    triggerGuardGeo.dispose();

    const triggerProfile = [
        [0.052 * S, 0.052 * S],
        [0.066 * S, 0.052 * S],
        [0.058 * S, 0.028 * S],
        [0.048 * S, 0.024 * S],
        [0.044 * S, 0.032 * S]
    ];
    const triggerGeo = makeBeveledExtrude(triggerProfile, 0.011 * S, 0.0025 * S, {
        axis: 'x', cornerRadius: 0.003 * S, bevelSegments: 2
    });
    animGroup.add(markNamedPart(makeMesh('pistol_trigger', triggerGeo, matTrim)));
    triggerGeo.dispose();

    // ---- Lower Metallic Chassis Frame, Under-Rail & Controls ----
    const frameLen = L.frameFrontZ - L.frameRearZ;
    const frameCenterZ = (L.frameRearZ + L.frameFrontZ) * 0.5;
    const lowerFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.frameW, L.frameH, frameLen, 0.009 * S, 2, 2.55), 0.12);
    const lowerFrame = markNamedPart(makeMesh('pistol_lower_frame', lowerFrameGeo, matFrame));
    lowerFrame.position.set(0, L.frameY, frameCenterZ);
    animGroup.add(lowerFrame);
    lowerFrameGeo.dispose();

    const beaverGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.frameW * 0.82, 0.020 * S, 0.036 * S, 0.006 * S, 2, 2.4));
    const beaverTail = makeMesh('pistol_beavertail', beaverGeo, matFrame);
    beaverTail.position.set(0, L.frameY - 0.008 * S, L.frameRearZ - 0.012 * S);
    animGroup.add(beaverTail);
    beaverGeo.dispose();

    const underRailLen = Math.max(0.06 * S, L.frameFrontZ - 0.105 * S);
    const underRailZ = L.frameFrontZ - underRailLen * 0.5 - 0.006 * S;
    const underRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.frameW * 0.64, 0.014 * S, underRailLen, 0.003 * S, 2, 2.4));
    const underRail = makeMesh('pistol_under_rail', underRailGeo, matFrame);
    underRail.position.set(0, L.underRailY + 0.004 * S, underRailZ);
    animGroup.add(underRail);
    underRailGeo.dispose();

    const toothGeo = makeRoundedBox(L.frameW * 0.68, 0.006 * S, 0.009 * S, 0.0015 * S, 1, 2.2);
    for (let i = 0; i < 3; i++) {
        const tz = underRailZ - underRailLen * 0.30 + i * (underRailLen * 0.30);
        const tooth = makeMesh(`pistol_rail_tooth_${i}`, toothGeo, matTrim);
        tooth.position.set(0, L.underRailY - 0.002 * S, tz);
        animGroup.add(tooth);
    }
    toothGeo.dispose();

    // Asymmetric tactical controls (Left-side mag release & safety selector)
    const magBtnGeo = makeRoundedBox(0.012 * S, 0.016 * S, 0.018 * S, 0.003 * S, 2, 2.3);
    const magBtn = makeMesh('pistol_mag_release', magBtnGeo, matTrim);
    magBtn.position.set(L.gripW * 0.5 + 0.004 * S, 0.036 * S, 0.018 * S);
    animGroup.add(magBtn);
    magBtnGeo.dispose();

    const safetyGeo = makeRoundedBox(0.012 * S, 0.012 * S, 0.030 * S, 0.003 * S, 2, 2.3);
    const safetyLever = makeMesh('pistol_safety_lever', safetyGeo, matTrim);
    safetyLever.position.set(L.frameW * 0.5 + 0.004 * S, L.frameY + 0.006 * S, -0.048 * S);
    safetyLever.rotation.x = -0.18;
    animGroup.add(safetyLever);
    safetyGeo.dispose();

    // ---- Layer 2: Prismatic Recoil Slide Assembly (-Z Recoil Stroke) ----
    const recoilSlidePivot = markNamedPart(mountPivotAtLocal('recoil_slide_pivot', animGroup, [0, L.slideY, 0], {
        role: 'recoil_slide', kind: 'prismatic_slide', order: 'XYZ', axes: ['z'],
        limitsMeters: { z: [-L.recoilStroke, 0] }, slideAxis: [0, 0, -1]
    }));

    const slideLen = L.slideFrontZ - L.slideRearZ;
    const slideCenterZ = (L.slideRearZ + L.slideFrontZ) * 0.5;
    const slideGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.slideW, L.slideH, slideLen, 0.011 * S, 2, 2.6, 0.92), 0.15);
    const slideMain = markNamedPart(makeMesh('pistol_recoil_slide', slideGeo, matBody));
    slideMain.position.set(0, 0, slideCenterZ);
    recoilSlidePivot.add(slideMain);
    slideGeo.dispose();

    const rearCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.slideW * 0.86, L.slideH * 0.84, 0.018 * S, 0.006 * S, 2, 2.45));
    const slideRearCap = markNamedPart(makeMesh('pistol_slide_rear_cap', rearCapGeo, matFrame));
    slideRearCap.position.set(0, 0, L.slideRearZ - 0.005 * S);
    recoilSlidePivot.add(slideRearCap);
    rearCapGeo.dispose();

    // Side recessed cooling louvers on recoil slide (zero manual rotation via upAxis)
    const ventLen = Math.min(0.072 * S, slideLen * 0.34);
    const ventZ = L.coreZ + 0.048 * S;
    for (const sx of [-1, 1]) {
        const ventGeo = makeRecessedPanel(0.014 * S, L.slideH * 0.54, ventLen, 0.004 * S, 0.006 * S, 0.002 * S, {
            upAxis: sx > 0 ? '+x' : '-x'
        });
        const vent = makeMesh(`pistol_slide_vent_${sx > 0 ? 'l' : 'r'}`, ventGeo, matFrame);
        vent.position.set(sx * (L.slideW * 0.5 + 0.001 * S), -0.002 * S, ventZ);
        recoilSlidePivot.add(vent);
        ventGeo.dispose();
    }

    // Rear slide grip serrations (Back-3/4 & Side tactile ribs)
    const serrGeo = makeRoundedBox(0.008 * S, L.slideH * 0.58, 0.007 * S, 0.002 * S, 1, 2.2);
    for (const sx of [-1, 1]) {
        for (let i = 0; i < 3; i++) {
            const rib = makeMesh(`pistol_serration_${sx > 0 ? 'l' : 'r'}_${i}`, serrGeo, matTrim);
            rib.position.set(sx * (L.slideW * 0.5 + 0.0015 * S), -0.002 * S, L.slideRearZ + (0.022 + i * 0.015) * S);
            rib.rotation.x = 0.22;
            recoilSlidePivot.add(rib);
        }
    }
    serrGeo.dispose();

    // Top dorsal rail spine (Top-down visual interest)
    const topSpineGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.slideW * 0.58, 0.014 * S, slideLen * 0.86, 0.004 * S, 2, 2.45));
    const topSpine = makeMesh('pistol_top_rail_spine', topSpineGeo, matFrame);
    topSpine.position.set(0, L.slideH * 0.5 + 0.004 * S, slideCenterZ);
    recoilSlidePivot.add(topSpine);
    topSpineGeo.dispose();

    // Chunky domed hardware rivets along slide seam
    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    for (const sx of [-1, 1]) {
        for (const [idx, rz] of [L.slideRearZ + 0.012 * S, L.slideFrontZ - 0.018 * S].entries()) {
            const riv = makeMesh(`pistol_rivet_${sx > 0 ? 'l' : 'r'}_${idx}`, rivetGeo, matTrim);
            riv.position.set(sx * (L.slideW * 0.49), -L.slideH * 0.34, rz);
            recoilSlidePivot.add(riv);
        }
    }
    rivetGeo.dispose();

    // 256px Rear Digital Ammo Counter Decal (Back-3/4 Hero Focal)
    const ammoDecalMat = makeCanvasDecal('mat_pistol_ammo_hud', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0B1220';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(8, 8, w - 16, h - 16);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 104px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('24', w * 0.5, h * 0.44, w * 0.78);
        for (let i = 0; i < 6; i++) {
            ctx2d.fillStyle = i < 5 ? glowHex : '#28364A';
            ctx2d.fillRect(28 + i * 34, h * 0.74, 24, 26);
        }
    }, {
        width: 256, height: 256, transparent: false, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.25 : 0.40,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.40,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });
    mountSurfaceDecal('pistol_rear_ammo_counter', slideRearCap, ammoDecalMat, [L.slideW * 0.56, L.slideH * 0.56], {
        face: '-z', surfaceOffset: 0.0045 * S, parent: recoilSlidePivot
    });

    // 256px Side Model Serial Plate Decal (+X Left Face)
    const serialDecalMat = makeCanvasDecal('mat_pistol_serial', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.frame;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = pal.trim;
        ctx2d.fillRect(0, 0, w, 14);
        ctx2d.fillRect(0, h - 14, w, 14);
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'left';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('MK-IV PULSE', 18, h * 0.42, w - 36);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 26px monospace';
        ctx2d.fillText('3.8GW // SAFE', 18, h * 0.74, w - 36);
    }, { width: 256, height: 128, roughness: 0.30, metalness: 0.25 });
    mountSurfaceDecal('pistol_side_serial_badge', slideMain, serialDecalMat, [0.068 * S, 0.028 * S], {
        face: '+x', offsetUV: [-0.012 * S, 0.004 * S], surfaceOffset: 0.0045 * S, parent: recoilSlidePivot
    });

    // ---- Exposed Energy Capacitor Core (core_pivot) ----
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.barrelY, L.coreZ], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 18, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)));
    coreCrystalGeo.scale(0.82, 0.82, 1.55);
    corePivot.add(makeMesh('pistol_plasma_core', coreCrystalGeo, matGlow, false));
    coreCrystalGeo.dispose();

    const coilGeo = new THREE.TorusGeometry(L.rCore * 1.16, 0.0045 * S, 6, lodSeg(14, 8));
    for (const [idx, cz] of [-0.018 * S, 0.018 * S].entries()) {
        const coil = makeMesh(`pistol_core_coil_${idx}`, coilGeo, matTrim);
        coil.position.set(0, L.barrelY, L.coreZ + cz);
        animGroup.add(coil);
    }
    coilGeo.dispose();

    const glassShieldGeo = makeRoundedBox(0.004 * S, L.slideH * 0.44, 0.052 * S, 0.0015 * S, 1, 2.2);
    for (const sx of [-1, 1]) {
        const shield = makeMesh(`pistol_core_glass_${sx > 0 ? 'l' : 'r'}`, glassShieldGeo, matGlass, false);
        shield.position.set(sx * (L.slideW * 0.5 + 0.006 * S), L.barrelY, L.coreZ);
        animGroup.add(shield);
    }
    glassShieldGeo.dispose();

    // ---- Layer 3: Coaxial Laser Barrel, Heatsink Fins & Muzzle Emitter (+Z Unobstructed) ----
    const barrelGeo = makeLatheProfile([
        [0, 0],
        [L.rBarrel * 1.15, 0],
        [L.rBarrel * 1.15, L.barrelLen * 0.25],
        [L.rBarrel * 0.96, L.barrelLen * 0.30],
        [L.rBarrel * 0.96, L.barrelLen * 0.84],
        [L.rMuzzle, L.barrelLen * 0.88],
        [L.rMuzzle, L.barrelLen],
        [0, L.barrelLen]
    ], lodSeg(16, 10));
    barrelGeo.rotateX(Math.PI * 0.5);
    const barrelMesh = markNamedPart(makeMesh('pistol_laser_barrel', bakeConvexEdgeHighlight(barrelGeo, 0.14), matFrame));
    barrelMesh.position.set(0, L.barrelY, L.barrelStartZ);
    animGroup.add(barrelMesh);
    barrelGeo.dispose();

    // Spaced heatsink radiator collars along barrel for stepped silhouette (CV >= 0.12)
    const finCount = barrelLength >= 0.28 ? 4 : 3;
    const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.slideW * 0.82, L.slideH * 0.78, 0.015 * S, 0.004 * S, 2, 2.45));
    for (let i = 0; i < finCount; i++) {
        const fz = L.slideFrontZ + 0.014 * S + i * ((L.muzzleZ - 0.032 * S - L.slideFrontZ) / Math.max(1, finCount));
        const fin = makeMesh(`pistol_heatsink_fin_${i}`, finGeo, i % 2 === 0 ? matBody : matTrim);
        fin.position.set(0, L.barrelY, fz);
        animGroup.add(fin);
    }
    finGeo.dispose();

    // Twin upper & lower magnetic focusing rails (strictly offset in Y so +Z bore is 100% clear)
    const railLen = Math.max(0.045 * S, L.muzzleZ - L.slideFrontZ - 0.012 * S);
    const railCenterZ = L.slideFrontZ + railLen * 0.5;
    const focusRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.011 * S, railLen, 0.003 * S, 2, 2.3));
    for (const [idx, sy] of [-1, 1].entries()) {
        const fRail = makeMesh(`pistol_focus_rail_${idx}`, focusRailGeo, matTrim);
        fRail.position.set(0, L.barrelY + sy * (L.rMuzzle + 0.007 * S), railCenterZ);
        animGroup.add(fRail);
    }
    focusRailGeo.dispose();

    // Muzzle emitter crown & glowing recessed lens (at L.muzzleZ, facing +Z)
    const crownGeo = makeLatheProfile([
        [0, 0],
        [L.rMuzzle * 1.18, 0],
        [L.rMuzzle * 1.24, 0.010 * S],
        [L.rMuzzle * 1.08, 0.022 * S],
        [0, 0.022 * S]
    ], lodSeg(16, 10));
    crownGeo.rotateX(Math.PI * 0.5);
    const muzzleCrown = markNamedPart(makeMesh('pistol_muzzle_crown', bakeConvexEdgeHighlight(crownGeo, 0.14), matTrim));
    muzzleCrown.position.set(0, L.barrelY, L.muzzleZ - 0.020 * S);
    animGroup.add(muzzleCrown);
    crownGeo.dispose();

    const emitterLensGeo = makeLatheProfile([
        [0, 0],
        [L.rBarrel * 0.68, 0],
        [L.rBarrel * 0.56, 0.006 * S],
        [0, 0.006 * S]
    ], lodSeg(12, 8));
    emitterLensGeo.rotateX(Math.PI * 0.5);
    const emitterLens = makeMesh('pistol_muzzle_lens', emitterLensGeo, matGlow, false);
    emitterLens.position.set(0, L.barrelY, L.muzzleZ - 0.002 * S);
    animGroup.add(emitterLens);
    emitterLensGeo.dispose();

    // ---- Sights & Structure Attachments (attachmentStyle) ----
    const rearSightGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.slideW * 0.62, 0.016 * S, 0.016 * S, 0.003 * S, 2, 2.3));
    const rearSight = makeMesh('pistol_rear_sight', rearSightGeo, matFrame);
    rearSight.position.set(0, L.slideH * 0.5 + 0.014 * S, L.slideRearZ + 0.016 * S);
    recoilSlidePivot.add(rearSight);
    rearSightGeo.dispose();

    const sightDotGeo = new THREE.SphereGeometry(0.0035 * S, 6, 6);
    for (const sx of [-1, 1]) {
        const dot = makeMesh(`pistol_rear_tritium_${sx > 0 ? 'l' : 'r'}`, sightDotGeo, matGlow, false);
        dot.position.set(sx * 0.011 * S, L.slideH * 0.5 + 0.015 * S, L.slideRearZ + 0.007 * S);
        recoilSlidePivot.add(dot);
    }

    const frontSightGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.018 * S, 0.016 * S, 0.003 * S, 2, 2.3));
    const frontSight = makeMesh('pistol_front_sight', frontSightGeo, matFrame);
    frontSight.position.set(0, L.barrelY + L.rMuzzle + 0.018 * S, L.muzzleZ - 0.024 * S);
    animGroup.add(frontSight);
    frontSightGeo.dispose();

    const frontDot = makeMesh('pistol_front_tritium', sightDotGeo, matGlow, false);
    frontDot.position.set(0, L.barrelY + L.rMuzzle + 0.021 * S, L.muzzleZ - 0.032 * S);
    animGroup.add(frontDot);
    sightDotGeo.dispose();

    if (attachmentStyle === 'holo_reflex' || attachmentStyle === 'tactical_full') {
        const opticBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.slideW * 0.72, 0.016 * S, 0.068 * S, 0.004 * S, 2, 2.4));
        const opticBase = markNamedPart(makeMesh('pistol_holo_base', opticBaseGeo, matFrame));
        opticBase.position.set(0, L.slideH * 0.5 + 0.016 * S, L.opticZ);
        recoilSlidePivot.add(opticBase);
        opticBaseGeo.dispose();

        const hoodProfile = [
            [-0.026 * S, 0],
            [0.026 * S, 0],
            [0.022 * S, 0.038 * S],
            [-0.018 * S, 0.038 * S],
            [-0.026 * S, 0.024 * S]
        ];
        const hoodHole = [
            [-0.016 * S, 0.008 * S],
            [0.014 * S, 0.008 * S],
            [0.012 * S, 0.030 * S],
            [-0.012 * S, 0.030 * S]
        ];
        const opticHoodGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hoodProfile, L.slideW * 0.74, 0.003 * S, {
            axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 2, holes: [hoodHole]
        }), 0.14);
        const opticHood = makeMesh('pistol_holo_hood', opticHoodGeo, matBody);
        opticHood.position.set(0, L.slideH * 0.5 + 0.022 * S, L.opticZ);
        recoilSlidePivot.add(opticHood);
        opticHoodGeo.dispose();

        const holoLensGeo = makeRoundedBox(L.slideW * 0.56, 0.024 * S, 0.004 * S, 0.001 * S, 1, 2.2);
        const holoLens = makeMesh('pistol_holo_lens', holoLensGeo, matGlass, false);
        holoLens.position.set(0, L.slideH * 0.5 + 0.041 * S, L.opticZ + 0.004 * S);
        recoilSlidePivot.add(holoLens);
        holoLensGeo.dispose();

        const reticleDotGeo = new THREE.SphereGeometry(0.003 * S, 6, 6);
        const reticleDot = makeMesh('pistol_holo_reticle', reticleDotGeo, matGlow, false);
        reticleDot.position.set(0, L.slideH * 0.5 + 0.041 * S, L.opticZ + 0.004 * S);
        recoilSlidePivot.add(reticleDot);
        reticleDotGeo.dispose();

        const knobGeo = makeLatheProfile([[0, 0], [0.007 * S, 0], [0.007 * S, 0.008 * S], [0, 0.008 * S]], 8);
        knobGeo.rotateZ(-Math.PI * 0.5);
        const opticKnob = makeMesh('pistol_holo_knob', knobGeo, matTrim);
        opticKnob.position.set(L.slideW * 0.36, L.slideH * 0.5 + 0.018 * S, L.opticZ + 0.010 * S);
        recoilSlidePivot.add(opticKnob);
        knobGeo.dispose();
    }

    if (attachmentStyle === 'tactical_full') {
        const podW = L.frameW * 0.84;
        const podH = 0.032 * S;
        const podLen = 0.076 * S;
        const podY = L.underRailY - podH * 0.5 - 0.002 * S;
        const podGeo = bakeConvexEdgeHighlight(makeRoundedBox(podW, podH, podLen, 0.007 * S, 2, 2.5), 0.12);
        const laserPod = markNamedPart(makeMesh('pistol_underbarrel_pod', podGeo, matBody));
        laserPod.position.set(0, podY, L.underZ);
        animGroup.add(laserPod);
        podGeo.dispose();

        const podBezelGeo = makeLatheProfile([
            [0, 0], [L.rPodLens * 1.25, 0], [L.rPodLens * 1.25, 0.014 * S], [0, 0.014 * S]
        ], 12);
        podBezelGeo.rotateX(Math.PI * 0.5);
        const podBezel = makeMesh('pistol_pod_bezel', podBezelGeo, matTrim);
        podBezel.position.set(0, podY, L.underZ + podLen * 0.5 - 0.004 * S);
        animGroup.add(podBezel);
        podBezelGeo.dispose();

        const podLensGeo = makeLatheProfile([[0, 0], [L.rPodLens * 0.82, 0], [L.rPodLens * 0.65, 0.005 * S], [0, 0.005 * S]], 10);
        podLensGeo.rotateX(Math.PI * 0.5);
        const podLens = makeMesh('pistol_pod_lens', podLensGeo, matGlow, false);
        podLens.position.set(0, podY, L.underZ + podLen * 0.5 + 0.008 * S);
        animGroup.add(podLens);
        podLensGeo.dispose();

        // Asymmetric right-side braided power conduit linking pod to frame
        const cableGeo = makeTaperedTube([
            [-podW * 0.42, podY, L.underZ - podLen * 0.28],
            [-podW * 0.62, podY + 0.016 * S, L.underZ - podLen * 0.42],
            [-L.frameW * 0.44, L.frameY - 0.004 * S, L.underZ - podLen * 0.36]
        ], 0.0045 * S, 10, 6);
        animGroup.add(makeMesh('pistol_pod_conduit', cableGeo, matGrip));
        cableGeo.dispose();
    }

    // ---- Sockets & Analytical Physics Collider ----
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('muzzle_fx', animGroup, [0, L.barrelY, L.muzzleZ + 0.004 * S], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addSocket('optic_rail', recoilSlidePivot, [0, L.slideH * 0.5 + 0.012 * S, L.opticZ], [0, 0, 0], { accepts: ['prop_small'] });
    addSocket('underbarrel_slot', animGroup, [0, L.underRailY, L.underZ], [0, 0, 0], { accepts: ['prop_small'] });

    addAutoCollider(animGroup, { name: 'col_weapon_main', type: 'box', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}