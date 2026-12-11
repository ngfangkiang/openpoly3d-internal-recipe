// Asset: desert_eagle_handcannon | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Chunky vinyl-hero .50 AE handcannon with trapezoidal fixed barrel, -Z prismatic recoil slide, exposed hammer, Picatinny rail, and modular muzzle/optic attachments.
// Rig: handheld_showcase | Pivot: grip-center [0,0,0] | Muzzle: +Z

export const meta = {
    id: 'desert_eagle_handcannon',
    name: 'Desert Eagle .50 AE Handcannon',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.36, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_ranged', 'recoil_slide', 'optic_ready'],
    sceneTags: ['weapon', 'pistol', 'handcannon', 'desert_eagle', 'tactical', 'firearm', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        finish: { type: 'select', group: 'style', default: 'brushed_chrome', options: ['brushed_chrome', 'gold_tiger', 'matte_black', 'titanium_cyber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        barrelLength: { type: 'number', group: 'proportion', default: 0.24, min: 0.19, max: 0.32, step: 0.03 },
        muzzleAttachment: { type: 'select', group: 'structure', default: 'compensator', options: ['none', 'compensator', 'suppressor'] },
        hasReflexOptic: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Brushed Chrome Tactical', values: { finish: 'brushed_chrome', accentColor: '', barrelLength: 0.24, muzzleAttachment: 'compensator', hasReflexOptic: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Matte Black Compact', values: { finish: 'matte_black', accentColor: '', barrelLength: 0.19, muzzleAttachment: 'none', hasReflexOptic: false, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Gold Sovereign Suppressed', values: { finish: 'gold_tiger', accentColor: '#FF9E2C', barrelLength: 0.31, muzzleAttachment: 'suppressor', hasReflexOptic: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Cyber Titanium Night-Ops', values: { finish: 'titanium_cyber', accentColor: '#00E5FF', barrelLength: 0.27, muzzleAttachment: 'compensator', hasReflexOptic: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Classic Gold Long-Barrel', values: { finish: 'gold_tiger', accentColor: '#FF3B6B', barrelLength: 0.28, muzzleAttachment: 'none', hasReflexOptic: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['tactical_ammo_crate', 'heavy_combat_rifle', 'reflex_red_dot_sight', 'bullet_50ae_shell'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal,
        inferEquipmentRoleProfile,
        makeBeveledExtrude, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const finish = pick(options.finish, ['brushed_chrome', 'gold_tiger', 'matte_black', 'titanium_cyber'], 'brushed_chrome');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barrelLength = clamp(options.barrelLength, 0.19, 0.32, 0.24);
    const muzzleAttachment = pick(options.muzzleAttachment, ['none', 'compensator', 'suppressor'], 'compensator');
    const hasReflexOptic = options.hasReflexOptic !== undefined ? Boolean(options.hasReflexOptic) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ finish, accentColor, barrelLength, muzzleAttachment, hasReflexOptic, nightMode, scale: S });

    inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity: finish === 'gold_tiger' ? 'legendary' : 'epic' });

    const PALETTES = {
        brushed_chrome: { primary: '#CBD5E0', frame: '#8E9AA8', dark: '#2E343D', grip: '#252930', accent: '#D4A24C', glow: '#38E86C' },
        gold_tiger: { primary: '#D8A648', frame: '#B8842E', dark: '#2A2522', grip: '#3A281E', accent: '#F2C96B', glow: '#FF9E2C' },
        matte_black: { primary: '#3C434E', frame: '#2B3038', dark: '#1E2228', grip: '#22262C', accent: '#7B8794', glow: '#38E86C' },
        titanium_cyber: { primary: '#7E8FA6', frame: '#36404E', dark: '#1E242D', grip: '#232832', accent: '#00C4E8', glow: '#00E5FF' }
    };
    const pal = PALETTES[finish] || PALETTES.brushed_chrome;
    const glowHex = resolveHex(accentColor, pal.glow);

    const attachExtraZ = muzzleAttachment === 'suppressor' ? 0.155 : muzzleAttachment === 'compensator' ? 0.058 : 0.0;
    const barrelStartZ = 0.036 * S;
    const barrelLen = barrelLength * S;
    const barrelEndZ = barrelStartZ + barrelLen;

    const L = strictLayout({
        S,
        gripW: 0.044 * S,
        gripBotY: -0.088 * S,
        gripTopY: 0.056 * S,
        frameW: 0.046 * S,
        frameBotY: 0.046 * S,
        frameTopY: 0.092 * S,
        frameRearZ: -0.068 * S,
        frameFrontZ: barrelEndZ - 0.014 * S,
        barrelStartZ,
        barrelLen,
        barrelEndZ,
        barrelW: 0.050 * S,
        barrelTopW: 0.034 * S,
        barrelBotY: 0.086 * S,
        barrelTopY: 0.148 * S,
        barrelY: 0.120 * S,
        rBore: 0.0125 * S,
        slideStartZ: -0.062 * S,
        slideEndZ: 0.044 * S,
        slideW: 0.056 * S,
        slideBotY: 0.084 * S,
        slideTopY: 0.150 * S,
        slideStroke: 0.054 * S,
        railTopY: 0.156 * S,
        railMidZ: barrelStartZ + barrelLen * 0.46,
        underbarrelZ: barrelStartZ + barrelLen * 0.52,
        muzzleZ: barrelEndZ + (attachExtraZ + 0.004) * S,
        rPin: 0.0055 * S,
        rTritium: 0.0038 * S,
        rSuppressor: 0.025 * S
    });

    const matPrimary = makeMat('mat_deagle_primary', 'metal_hardware', {
        color: pal.primary,
        roughness: finish === 'matte_black' ? 0.34 : 0.22,
        metalness: 0.56,
        hdrMetalness: finish === 'matte_black' ? 0.78 : 0.92
    });
    const matFrame = makeMat('mat_deagle_frame', 'primary_surface', {
        color: pal.frame,
        roughness: 0.32,
        metalness: 0.50,
        hdrMetalness: 0.84
    });
    const matDark = makeMat('mat_deagle_dark', 'metal_hardware', {
        color: pal.dark,
        roughness: 0.44,
        metalness: 0.46,
        hdrMetalness: 0.76
    });
    const matGrip = makeMat('mat_deagle_grip', 'secondary_trim', {
        color: pal.grip,
        roughness: 0.84,
        metalness: 0.02,
        microKind: 'knurled_grip'
    });
    const matAccent = makeMat('mat_deagle_accent', 'metal_hardware', {
        color: pal.accent,
        roughness: 0.26,
        metalness: 0.54,
        hdrMetalness: 0.88
    });
    const matOpticGlass = makeMat('mat_deagle_glass', 'glass_clear', {
        color: '#8FD3F4',
        roughness: 0.10,
        metalness: 0.12,
        transparent: true,
        opacity: 0.42,
        depthWrite: false
    });
    const matTritium = makeMat('mat_deagle_tritium', 'emissive_core', {
        color: glowHex,
        roughness: 0.12,
        metalness: 0.10,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
        const p = PALETTES[applied.finish] || PALETTES.brushed_chrome;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_deagle_primary) {
            matByName.mat_deagle_primary.color.set(p.primary);
            setBasePbr(matByName.mat_deagle_primary, {
                roughness: applied.finish === 'matte_black' ? 0.34 : 0.22,
                hdrMetalness: applied.finish === 'matte_black' ? 0.78 : 0.92
            });
        }
        if (matByName.mat_deagle_frame) matByName.mat_deagle_frame.color.set(p.frame);
        if (matByName.mat_deagle_dark) matByName.mat_deagle_dark.color.set(p.dark);
        if (matByName.mat_deagle_grip) matByName.mat_deagle_grip.color.set(p.grip);
        if (matByName.mat_deagle_accent) matByName.mat_deagle_accent.color.set(p.accent);
        if (matByName.mat_deagle_tritium) {
            matByName.mat_deagle_tritium.color.set(g);
            setDayEmissive(matByName.mat_deagle_tritium, g, 0.32);
            setNightEmissive(matByName.mat_deagle_tritium, g, 1.55);
        }
    });

    // 1. Ergonomic Angled Grip Frame (centered on [0, 0, 0])
    const gripProfile = [
        [-0.044 * S, L.gripBotY],
        [0.022 * S, L.gripBotY + 0.008 * S],
        [0.042 * S, L.gripTopY + 0.006 * S],
        [-0.036 * S, L.gripTopY + 0.008 * S],
        [-0.056 * S, 0.022 * S]
    ];
    const gripCoreGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(gripProfile, L.gripW, 0.007 * S, {
        axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2
    }), 0.12);
    const gripCore = markNamedPart(makeMesh('deagle_grip_core', gripCoreGeo, matFrame));
    animGroup.add(gripCore);
    gripCoreGeo.dispose();

    // Wraparound Rubber Grip Panels (left & right with chunky palm swell)
    const panelProfile = [
        [-0.036 * S, L.gripBotY + 0.016 * S],
        [0.014 * S, L.gripBotY + 0.020 * S],
        [0.028 * S, L.gripTopY - 0.014 * S],
        [-0.024 * S, L.gripTopY - 0.010 * S],
        [-0.042 * S, 0.018 * S]
    ];
    const panelGeo = makeBeveledExtrude(panelProfile, 0.010 * S, 0.004 * S, {
        axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2
    });
    for (const sx of [-1, 1]) {
        const panel = makeMesh(`deagle_grip_panel_${sx > 0 ? 'l' : 'r'}`, panelGeo, matGrip);
        panel.position.set(sx * (L.gripW * 0.5 + 0.0015 * S), 0, 0);
        animGroup.add(panel);
    }
    panelGeo.dispose();

    // Backstrap rubber spine wrap
    const backstrapGeo = makeRoundedBox(L.gripW * 0.86, 0.112 * S, 0.016 * S, 0.006 * S, 2, 2.4);
    const backstrap = makeMesh('deagle_grip_backstrap', backstrapGeo, matGrip);
    backstrap.position.set(0, -0.018 * S, -0.040 * S);
    backstrap.rotation.x = 0.22;
    animGroup.add(backstrap);
    backstrapGeo.dispose();

    // Grip screws & mag release button
    const screwGeo = new THREE.SphereGeometry(L.rPin, 8, 6);
    for (const sx of [-1, 1]) {
        for (const [sy, sz] of [[-0.052 * S, -0.014 * S], [0.018 * S, -0.006 * S]]) {
            const screw = makeMesh(`grip_screw_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, screwGeo, matAccent);
            screw.position.set(sx * (L.gripW * 0.5 + 0.007 * S), sy, sz);
            animGroup.add(screw);
        }
    }
    const magRelGeo = makeRoundedBox(0.010 * S, 0.014 * S, 0.014 * S, 0.003 * S, 2, 2.3);
    const magRel = makeMesh('deagle_mag_release', magRelGeo, matDark);
    magRel.position.set(L.gripW * 0.5 + 0.004 * S, 0.030 * S, 0.022 * S);
    animGroup.add(magRel);
    magRelGeo.dispose();

    // 2. Removable Magazine Pivot (prismatic_slide along -Y)
    const magPivot = markNamedPart(mountPivotAtLocal('mag_pivot', animGroup, [0, L.gripBotY, -0.012 * S], {
        role: 'magazine_slide', kind: 'prismatic_slide', axes: ['y'],
        limitsMeters: { y: [-0.085 * S, 0] }, defaultOpenRatio: 0
    }));
    const magBodyGeo = makeRoundedBox(L.gripW * 0.72, 0.056 * S, 0.048 * S, 0.006 * S, 2, 2.4);
    const magBody = makeMesh('deagle_mag_body', magBodyGeo, matDark);
    magBody.position.set(0, 0.022 * S, 0.004 * S);
    magPivot.add(magBody);
    magBodyGeo.dispose();

    const magPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.gripW * 1.06, 0.020 * S, 0.072 * S, 0.006 * S, 2, 2.5), 0.10);
    const magPad = makeMesh('deagle_mag_baseplate', magPadGeo, matDark);
    magPad.position.set(0, -0.008 * S, 0.002 * S);
    magPivot.add(magPad);
    magPadGeo.dispose();

    // 3. Lower Receiver Frame, Beavertail & Squared Trigger Guard
    const frameProfile = [
        [L.frameRearZ, L.frameBotY + 0.018 * S],
        [-0.036 * S, L.frameBotY + 0.004 * S],
        [0.036 * S, L.frameBotY],
        [L.frameFrontZ, L.frameBotY + 0.002 * S],
        [L.frameFrontZ + 0.010 * S, L.frameTopY - 0.004 * S],
        [L.frameRearZ + 0.008 * S, L.frameTopY],
        [L.frameRearZ - 0.008 * S, L.frameTopY - 0.012 * S]
    ];
    const frameGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(frameProfile, L.frameW, 0.006 * S, {
        axis: 'x', cornerRadius: 0.007 * S, bevelSegments: 2
    }), 0.14);
    const frameMesh = markNamedPart(makeMesh('deagle_lower_frame', frameGeo, matFrame));
    animGroup.add(frameMesh);
    frameGeo.dispose();

    // Underbarrel tactical rail rib
    const underRailGeo = makeRoundedBox(L.frameW * 0.62, 0.010 * S, L.barrelLen * 0.56, 0.003 * S, 2, 2.3);
    const underRail = makeMesh('deagle_underbarrel_rail', underRailGeo, matDark);
    underRail.position.set(0, L.frameBotY - 0.002 * S, L.underbarrelZ);
    animGroup.add(underRail);
    underRailGeo.dispose();

    // Squared combat trigger guard
    const guardBotGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.011 * S, 0.088 * S, 0.004 * S, 2, 2.4), 0.10);
    const guardBot = makeMesh('deagle_trigger_guard_bot', guardBotGeo, matFrame);
    guardBot.position.set(0, 0.008 * S, 0.068 * S);
    animGroup.add(guardBot);
    guardBotGeo.dispose();

    const guardFrontGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.048 * S, 0.012 * S, 0.004 * S, 2, 2.4), 0.10);
    const guardFront = makeMesh('deagle_trigger_guard_front', guardFrontGeo, matFrame);
    guardFront.position.set(0, 0.030 * S, 0.108 * S);
    guardFront.rotation.x = -0.18;
    animGroup.add(guardFront);
    guardFrontGeo.dispose();

    // Slide stop lever & takedown latch on frame flanks
    const slideStopGeo = makeRoundedBox(0.008 * S, 0.012 * S, 0.044 * S, 0.003 * S, 2, 2.3);
    const slideStop = makeMesh('deagle_slide_stop', slideStopGeo, matDark);
    slideStop.position.set(L.frameW * 0.5 + 0.003 * S, 0.078 * S, 0.032 * S);
    animGroup.add(slideStop);
    slideStopGeo.dispose();

    const takedownGeo = makeRoundedBox(0.009 * S, 0.016 * S, 0.022 * S, 0.003 * S, 2, 2.3);
    const takedown = makeMesh('deagle_takedown_lever', takedownGeo, matDark);
    takedown.position.set(-L.frameW * 0.5 - 0.003 * S, 0.074 * S, 0.064 * S);
    animGroup.add(takedown);
    takedownGeo.dispose();

    // 4. Articulated Trigger Pivot
    const triggerPivot = markNamedPart(mountPivotAtLocal('trigger_pivot', animGroup, [0, 0.052 * S, 0.066 * S], {
        role: 'trigger_pull', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-28, 0] }
    }));
    const trigPts = [
        [-0.004 * S, 0.006 * S],
        [0.008 * S, 0.006 * S],
        [0.014 * S, -0.028 * S],
        [0.004 * S, -0.032 * S],
        [0.001 * S, -0.012 * S]
    ];
    const triggerGeo = makeBeveledExtrude(trigPts, 0.010 * S, 0.0025 * S, {
        axis: 'x', cornerRadius: 0.003 * S, bevelSegments: 2
    });
    triggerPivot.add(makeMesh('deagle_trigger_blade', triggerGeo, matDark));
    triggerGeo.dispose();

    // 5. Exposed Skeletonized Hammer Pivot (back_34 focal detail)
    const hammerPivot = markNamedPart(mountPivotAtLocal('hammer_pivot', animGroup, [0, 0.088 * S, -0.056 * S], {
        role: 'hammer_cock', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-55, 0] }
    }));
    const hammerPts = [
        [-0.006 * S, -0.004 * S],
        [0.010 * S, -0.004 * S],
        [0.008 * S, 0.028 * S],
        [-0.018 * S, 0.036 * S],
        [-0.024 * S, 0.026 * S],
        [-0.010 * S, 0.014 * S]
    ];
    const hammerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hammerPts, 0.014 * S, 0.003 * S, {
        axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 2
    }), 0.14);
    hammerPivot.add(makeMesh('deagle_hammer', hammerGeo, matAccent));
    hammerGeo.dispose();

    // 6. Iconic Trapezoidal Fixed Barrel Shroud (along +Z)
    const bw = L.barrelW * 0.5;
    const btw = L.barrelTopW * 0.5;
    const barrelCross = [
        [-bw, L.barrelBotY],
        [bw, L.barrelBotY],
        [bw, L.barrelBotY + 0.024 * S],
        [btw, L.barrelTopY],
        [-btw, L.barrelTopY],
        [-bw, L.barrelBotY + 0.024 * S]
    ];
    const barrelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(barrelCross, L.barrelLen, 0.0055 * S, {
        axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 2
    }), 0.16);
    const barrelMesh = markNamedPart(makeMesh('deagle_barrel_shroud', barrelGeo, matPrimary));
    barrelMesh.position.set(0, 0, L.barrelStartZ + L.barrelLen * 0.5);
    animGroup.add(barrelMesh);
    barrelGeo.dispose();

    // Longitudinal side barrel flutes (recessed panels on +X / -X)
    const fluteLen = L.barrelLen * 0.68;
    for (const sx of [-1, 1]) {
        const fluteGeo = makeRecessedPanel(0.012 * S, 0.016 * S, fluteLen, 0.0035 * S, 0.006 * S, 0.002 * S, {
            upAxis: sx > 0 ? '+x' : '-x'
        });
        const flute = makeMesh(`deagle_barrel_flute_${sx > 0 ? 'l' : 'r'}`, fluteGeo, matDark);
        flute.position.set(sx * (bw - 0.002 * S), L.barrelBotY + 0.015 * S, L.barrelStartZ + L.barrelLen * 0.52);
        animGroup.add(flute);
        fluteGeo.dispose();
    }

    // Dark recessed inner bore sleeve at barrel crown
    const boreProfile = [
        [0, -0.020 * S],
        [L.rBore * 1.18, -0.020 * S],
        [L.rBore * 1.18, 0.006 * S],
        [L.rBore * 0.85, 0.006 * S],
        [L.rBore * 0.78, -0.012 * S],
        [0, -0.012 * S]
    ];
    const boreGeo = makeLatheProfile(boreProfile, 14, null, 35);
    const boreMesh = makeMesh('deagle_muzzle_bore', boreGeo, matDark);
    boreMesh.rotation.x = Math.PI * 0.5;
    boreMesh.position.set(0, L.barrelY, L.barrelEndZ - 0.001 * S);
    animGroup.add(boreMesh);
    boreGeo.dispose();

    // Top Picatinny / Weaver Rail along barrel crown
    const railBaseGeo = makeRoundedBox(L.barrelTopW * 0.84, 0.009 * S, L.barrelLen * 0.84, 0.0025 * S, 2, 2.3);
    const railBase = makeMesh('deagle_top_rail_base', railBaseGeo, matDark);
    railBase.position.set(0, L.barrelTopY + 0.001 * S, L.barrelStartZ + L.barrelLen * 0.46);
    animGroup.add(railBase);
    railBaseGeo.dispose();

    const toothCount = 7;
    const toothGeo = makeRoundedBox(L.barrelTopW * 0.92, 0.007 * S, 0.011 * S, 0.002 * S, 2, 2.2);
    for (let i = 0; i < toothCount; i++) {
        const tz = L.barrelStartZ + 0.018 * S + (i / (toothCount - 1)) * (L.barrelLen * 0.74);
        const tooth = makeMesh(`deagle_rail_tooth_${i + 1}`, toothGeo, matDark);
        tooth.position.set(0, L.barrelTopY + 0.0055 * S, tz);
        animGroup.add(tooth);
    }
    toothGeo.dispose();

    // Front Ramp Iron Sight + Tritium Glowing Dot
    const fSightGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.012 * S, 0], [0.008 * S, 0], [0.008 * S, 0.016 * S], [-0.002 * S, 0.014 * S]
    ], 0.010 * S, 0.002 * S, { axis: 'x', cornerRadius: 0.002 * S, bevelSegments: 2 }), 0.10);
    const fSight = makeMesh('deagle_front_sight', fSightGeo, matDark);
    fSight.position.set(0, L.barrelTopY - 0.001 * S, L.barrelEndZ - 0.016 * S);
    animGroup.add(fSight);
    fSightGeo.dispose();

    const tritGeo = new THREE.SphereGeometry(L.rTritium, 8, 6);
    const fTrit = makeMesh('deagle_front_tritium', tritGeo, matTritium, false);
    fTrit.position.set(0, L.barrelTopY + 0.010 * S, L.barrelEndZ - 0.022 * S);
    animGroup.add(fTrit);

    // 7. Reciprocating Rear Slide Pivot (prismatic_slide strictly backward -Z)
    const slideLen = L.slideEndZ - L.slideStartZ;
    const slideMidZ = (L.slideStartZ + L.slideEndZ) * 0.5;
    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_slide_pivot', animGroup, [0, 0, 0], {
        role: 'recoil_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [-L.slideStroke, 0] }, defaultOpenRatio: 0
    }));

    const sw = L.slideW * 0.5;
    const stw = L.barrelTopW * 0.5 + 0.004 * S;
    const slideCross = [
        [-sw, L.slideBotY],
        [sw, L.slideBotY],
        [sw, L.slideBotY + 0.030 * S],
        [stw, L.slideTopY],
        [-stw, L.slideTopY],
        [-sw, L.slideBotY + 0.030 * S]
    ];
    const slideGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(slideCross, slideLen, 0.0055 * S, {
        axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 2
    }), 0.16);
    const slideMesh = markNamedPart(makeMesh('deagle_recoil_slide', slideGeo, matPrimary));
    slideMesh.position.set(0, 0, slideMidZ);
    recoilPivot.add(slideMesh);
    slideGeo.dispose();

    // Right-side Ejection Port Recess
    const ejectGeo = makeRecessedPanel(0.014 * S, 0.026 * S, 0.044 * S, 0.004 * S, 0.008 * S, 0.002 * S, { upAxis: '-x' });
    const ejectPort = makeMesh('deagle_ejection_port', ejectGeo, matDark);
    ejectPort.position.set(-sw + 0.002 * S, L.barrelY + 0.004 * S, 0.016 * S);
    recoilPivot.add(ejectPort);
    ejectGeo.dispose();

    // Rear Cocking Serrations (5 angled ribs on both slide flanks)
    const serrGeo = makeRoundedBox(0.007 * S, 0.032 * S, 0.0055 * S, 0.0015 * S, 2, 2.2);
    for (const sx of [-1, 1]) {
        for (let i = 0; i < 5; i++) {
            const serr = makeMesh(`slide_serr_${sx > 0 ? 'l' : 'r'}_${i + 1}`, serrGeo, matDark);
            serr.position.set(sx * (sw + 0.001 * S), L.slideBotY + 0.022 * S, L.slideStartZ + 0.014 * S + i * 0.0095 * S);
            serr.rotation.x = 0.22;
            recoilPivot.add(serr);
        }
    }
    serrGeo.dispose();

    // Ambidextrous Wing Thumb Safeties on Slide
    const safetyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.015 * S, 0.026 * S, 0.003 * S, 2, 2.4), 0.12);
    for (const sx of [-1, 1]) {
        const safety = makeMesh(`deagle_thumb_safety_${sx > 0 ? 'l' : 'r'}`, safetyGeo, matDark);
        safety.position.set(sx * (sw + 0.004 * S), L.slideTopY - 0.016 * S, L.slideStartZ + 0.024 * S);
        recoilPivot.add(safety);
    }
    safetyGeo.dispose();

    // Rear Slide Backplate & Firing Pin Boss (back_34 detail)
    const backPlateGeo = makeRoundedBox(L.slideW * 0.72, 0.042 * S, 0.009 * S, 0.003 * S, 2, 2.3);
    const backPlate = makeMesh('deagle_slide_backplate', backPlateGeo, matDark);
    backPlate.position.set(0, L.barrelY + 0.006 * S, L.slideStartZ - 0.002 * S);
    recoilPivot.add(backPlate);
    backPlateGeo.dispose();

    // Rear Combat Notch Sight + Dual Tritium Night Dots
    const rSightBlockGeo = makeRoundedBox(0.012 * S, 0.015 * S, 0.016 * S, 0.003 * S, 2, 2.3);
    for (const sx of [-1, 1]) {
        const rs = makeMesh(`deagle_rear_sight_${sx > 0 ? 'l' : 'r'}`, rSightBlockGeo, matDark);
        rs.position.set(sx * 0.011 * S, L.slideTopY + 0.006 * S, L.slideStartZ + 0.014 * S);
        recoilPivot.add(rs);

        const rt = makeMesh(`deagle_rear_tritium_${sx > 0 ? 'l' : 'r'}`, tritGeo, matTritium, false);
        rt.position.set(sx * 0.011 * S, L.slideTopY + 0.009 * S, L.slideStartZ + 0.005 * S);
        recoilPivot.add(rt);
    }
    rSightBlockGeo.dispose();
    tritGeo.dispose();
    screwGeo.dispose();

    // 8. Modular Muzzle Attachment (Compensator / Octagonal Suppressor / None)
    if (muzzleAttachment === 'compensator') {
        const compLen = 0.062 * S;
        const compGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(barrelCross, compLen, 0.005 * S, {
            axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 2
        }), 0.16);
        const compMesh = markNamedPart(makeMesh('deagle_compensator', compGeo, matDark));
        compMesh.position.set(0, 0, L.barrelEndZ + compLen * 0.5 - 0.004 * S);
        animGroup.add(compMesh);
        compGeo.dispose();

        // Twin top expansion ports
        const portGeo = makeRecessedPanel(0.022 * S, 0.012 * S, 0.018 * S, 0.003 * S, 0.007 * S, 0.002 * S, { upAxis: '+y' });
        for (let i = 0; i < 2; i++) {
            const port = makeMesh(`deagle_comp_port_${i + 1}`, portGeo, matAccent);
            port.position.set(0, L.barrelTopY - 0.002 * S, L.barrelEndZ + 0.014 * S + i * 0.024 * S);
            animGroup.add(port);
        }
        portGeo.dispose();

        // Front muzzle crown ring
        const crownGeo = makeLatheProfile(boreProfile, 14, null, 35);
        const crown = makeMesh('deagle_comp_crown', crownGeo, matAccent);
        crown.rotation.x = Math.PI * 0.5;
        crown.position.set(0, L.barrelY, L.barrelEndZ + compLen - 0.005 * S);
        animGroup.add(crown);
        crownGeo.dispose();
    } else if (muzzleAttachment === 'suppressor') {
        const supLen = 0.160 * S;
        const rS = L.rSuppressor;
        const octPts = [];
        for (let i = 0; i < 8; i++) {
            const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
            octPts.push([Math.cos(a) * rS, Math.sin(a) * rS]);
        }
        const supGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(octPts, supLen, 0.0045 * S, {
            axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 2
        }), 0.14);
        const supMesh = markNamedPart(makeMesh('deagle_suppressor', supGeo, matDark));
        supMesh.position.set(0, L.barrelY, L.barrelEndZ + supLen * 0.5 - 0.006 * S);
        animGroup.add(supMesh);
        supGeo.dispose();

        // Suppressor rear locking collar & front endcap
        const colGeo = makeLatheProfile([
            [0, 0], [rS * 1.12, 0], [rS * 1.12, 0.022 * S], [0, 0.022 * S]
        ], 14, null, 35);
        const supCollar = makeMesh('deagle_suppressor_collar', colGeo, matAccent);
        supCollar.rotation.x = Math.PI * 0.5;
        supCollar.position.set(0, L.barrelY, L.barrelEndZ - 0.008 * S);
        animGroup.add(supCollar);
        colGeo.dispose();

        const capGeo = makeLatheProfile(boreProfile, 14, null, 35);
        const supCap = makeMesh('deagle_suppressor_crown', capGeo, matAccent);
        supCap.rotation.x = Math.PI * 0.5;
        supCap.position.set(0, L.barrelY, L.barrelEndZ + supLen - 0.007 * S);
        animGroup.add(supCap);
        capGeo.dispose();
    }

    // 9. Optional Reflex Red-Dot Optic on Top Rail
    if (hasReflexOptic) {
        const optZ = L.railMidZ - 0.010 * S;
        const optBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.015 * S, 0.068 * S, 0.004 * S, 2, 2.4), 0.12);
        const optBase = markNamedPart(makeMesh('deagle_optic_base', optBaseGeo, matDark));
        optBase.position.set(0, L.railTopY + 0.004 * S, optZ);
        animGroup.add(optBase);
        optBaseGeo.dispose();

        // U-shaped protective optic hood (open front & back, unobstructed sightline)
        const hoodSideGeo = makeRoundedBox(0.007 * S, 0.036 * S, 0.056 * S, 0.0025 * S, 2, 2.3);
        for (const sx of [-1, 1]) {
            const hs = makeMesh(`deagle_optic_hood_${sx > 0 ? 'l' : 'r'}`, hoodSideGeo, matDark);
            hs.position.set(sx * 0.015 * S, L.railTopY + 0.026 * S, optZ);
            animGroup.add(hs);
        }
        hoodSideGeo.dispose();

        const hoodTopGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.008 * S, 0.056 * S, 0.003 * S, 2, 2.4), 0.12);
        const hoodTop = makeMesh('deagle_optic_hood_top', hoodTopGeo, matAccent);
        hoodTop.position.set(0, L.railTopY + 0.044 * S, optZ);
        animGroup.add(hoodTop);
        hoodTopGeo.dispose();

        // Tinted reflex glass lens & glowing center dot
        const lensGeo = makeRoundedBox(0.024 * S, 0.028 * S, 0.004 * S, 0.002 * S, 2, 2.2);
        const lens = makeMesh('deagle_optic_lens', lensGeo, matOpticGlass, false);
        lens.position.set(0, L.railTopY + 0.026 * S, optZ + 0.016 * S);
        animGroup.add(lens);
        lensGeo.dispose();

        const dotGeo = new THREE.SphereGeometry(0.0032 * S, 8, 6);
        const dot = makeMesh('deagle_optic_reticle', dotGeo, matTritium, false);
        dot.position.set(0, L.railTopY + 0.026 * S, optZ + 0.014 * S);
        animGroup.add(dot);
        dotGeo.dispose();
    }

    // 10. Crisp 512px Engraved Markings Decal on Both Barrel Flanks
    const engravingMat = makeCanvasDecal('mat_deagle_engraving', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = finish === 'matte_black' ? '#CBD5E0' : '#1E242D';
        ctx2d.font = 'bold 44px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('DESERT EAGLE .50 AE', w * 0.5, h * 0.42, w * 0.88);
        ctx2d.fillStyle = pal.accent;
        ctx2d.fillRect(w * 0.10, h * 0.72, w * 0.80, h * 0.10);
    }, { width: 512, height: 128, roughness: 0.30, metalness: 0.35 });

    mountSurfaceDecal('deagle_marking_l', barrelMesh, engravingMat, [L.barrelLen * 0.68, 0.018 * S], {
        face: '+x', offsetUV: [0, 0.008 * S], surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: animGroup
    });
    mountSurfaceDecal('deagle_marking_r', barrelMesh, engravingMat, [L.barrelLen * 0.68, 0.018 * S], {
        face: '-x', offsetUV: [0, 0.008 * S], surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: animGroup
    });

    // 11. Standard Sockets & Tight L-Shape Analytical Colliders
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('muzzle_fx', animGroup, [0, L.barrelY, L.muzzleZ], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addSocket('optic_rail', animGroup, [0, L.railTopY, L.railMidZ], [0, 0, 0], { accepts: ['prop_small'] });
    addSocket('underbarrel_slot', animGroup, [0, L.frameBotY, L.underbarrelZ], [0, 0, 0], { accepts: ['prop_small'] });

    addAutoCollider([barrelMesh, frameMesh, recoilPivot], { name: 'col_deagle_upper', type: 'box', parentNode: animGroup, layer: 'equipment' });
    addAutoCollider([gripCore, magPivot], { name: 'col_deagle_grip', type: 'box', parentNode: animGroup, layer: 'equipment' });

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