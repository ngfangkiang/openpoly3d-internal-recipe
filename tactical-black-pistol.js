// Asset: tactical_black_pistol | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Chunky vinyl-chibi tactical low-poly black pistol with prismatic recoil slide,
// articulated trigger/magazine, tritium iron sights, and modular suppressor/reflex attachments.

export const meta = {
    id: 'tactical_black_pistol',
    name: 'Lowpoly Black Pistol',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_ranged', 'prismatic_slide', 'modular_optic'],
    sceneTags: ['weapon', 'pistol', 'sidearm', 'black', 'tactical', 'scifi_trooper', 'lowpoly', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        finish: { type: 'select', group: 'style', default: 'matte_black', options: ['matte_black', 'gunmetal', 'stealth_ops'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        barrelLength: { type: 'number', group: 'proportion', default: 0.24, min: 0.18, max: 0.34, step: 0.04 },
        attachmentStyle: { type: 'select', group: 'structure', default: 'compact', options: ['compact', 'suppressor', 'reflex_tactical'] },
        slideBlowback: { type: 'number', group: 'state', default: 0, min: 0, max: 1, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Tactical Black 9mm', values: { finish: 'matte_black', accentColor: '', barrelLength: 0.24, attachmentStyle: 'compact', slideBlowback: 0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Subcompact Sidearm', values: { finish: 'matte_black', accentColor: '', barrelLength: 0.18, attachmentStyle: 'compact', slideBlowback: 0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Long-Slide Operator', values: { finish: 'gunmetal', accentColor: '', barrelLength: 0.34, attachmentStyle: 'reflex_tactical', slideBlowback: 0, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Ops Reflex', values: { finish: 'stealth_ops', accentColor: '#00E5FF', barrelLength: 0.26, attachmentStyle: 'reflex_tactical', slideBlowback: 0.5, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Silenced Spec-Ops', values: { finish: 'stealth_ops', accentColor: '#FF9E2C', barrelLength: 0.28, attachmentStyle: 'suppressor', slideBlowback: 0, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['tactical_combat_knife', 'ammo_crate_military', 'holo_target_drone', 'scifi_tactical_trooper'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        inferEquipmentRoleProfile, makeBeveledExtrude, makeRoundedBox,
        makeLatheProfile, makeRecessedPanel, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
        markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const finish = pick(options.finish, ['matte_black', 'gunmetal', 'stealth_ops'], 'matte_black');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barrelLength = clamp(options.barrelLength, 0.18, 0.34, 0.24);
    const attachmentStyle = pick(options.attachmentStyle, ['compact', 'suppressor', 'reflex_tactical'], 'compact');
    const slideBlowback = clamp(options.slideBlowback, 0, 1, 0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ finish, accentColor, barrelLength, attachmentStyle, slideBlowback, nightMode, scale: S });

    inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity: 'rare' });

    const PALETTES = {
        matte_black: { slide: '#262A32', frame: '#1C1F25', grip: '#15171C', steel: '#646D7A', glow: '#39FF14' },
        gunmetal: { slide: '#3B424D', frame: '#23272F', grip: '#191C22', steel: '#8B95A5', glow: '#00E5FF' },
        stealth_ops: { slide: '#1D2128', frame: '#16191F', grip: '#111318', steel: '#4C5460', glow: '#FF9E2C' }
    };
    const pal = PALETTES[finish] || PALETTES.matte_black;
    const glowHex = resolveHex(accentColor, pal.glow);

    const slideRearZ = -0.062 * S;
    const slideFrontZ = (barrelLength - 0.056) * S;
    const slideLen = slideFrontZ - slideRearZ;
    const suppressorLen = attachmentStyle === 'suppressor' ? 0.135 * S : 0;
    const barrelTipZ = slideFrontZ + 0.014 * S;
    const muzzleZ = barrelTipZ + suppressorLen;

    const L = strictLayout({
        S,
        slideW: 0.052 * S,
        slideH: 0.056 * S,
        slideRearZ,
        slideFrontZ,
        slideLen,
        slideCenterZ: (slideRearZ + slideFrontZ) * 0.5,
        slideBottomY: 0.088 * S,
        slideCenterY: 0.116 * S,
        slideTopY: 0.144 * S,
        frameW: 0.048 * S,
        frameH: 0.044 * S,
        frameRearZ: -0.068 * S,
        frameFrontZ: slideFrontZ - 0.010 * S,
        frameCenterY: 0.068 * S,
        gripW: 0.044 * S,
        gripTiltRad: -0.23,
        barrelY: 0.118 * S,
        rBarrel: 0.0125 * S,
        rGuide: 0.0075 * S,
        rPin: 0.0052 * S,
        rSuppressor: 0.024 * S,
        barrelTipZ,
        suppressorLen,
        muzzleZ,
        recoilStroke: 0.044 * S,
        hasSuppressor: attachmentStyle === 'suppressor',
        hasReflexTactical: attachmentStyle === 'reflex_tactical'
    });

    const matSlide = makeMat('mat_pistol_slide', 'primary_surface', {
        color: pal.slide, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.86, microKind: 'panel_lines'
    });
    const matFrame = makeMat('mat_pistol_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.72, metalness: 0.05, microKind: 'rubber'
    });
    const matGrip = makeMat('mat_pistol_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.86, metalness: 0.02, microKind: 'knurled_grip'
    });
    const matSteel = makeMat('mat_pistol_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matBore = makeMat('mat_pistol_bore', 'metal_hardware', {
        color: '#0D0F12', roughness: 0.90, metalness: 0.08
    });
    const matGlass = makeMat('mat_pistol_glass', 'glass_clear', {
        color: '#6CC4F4', roughness: 0.10, metalness: 0.15, transparent: true, opacity: 0.36, depthWrite: false
    });
    const matTritium = makeMat('mat_pistol_tritium', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.finish] || PALETTES.matte_black;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pistol_slide) matByName.mat_pistol_slide.color.set(p.slide);
        if (matByName.mat_pistol_frame) matByName.mat_pistol_frame.color.set(p.frame);
        if (matByName.mat_pistol_grip) matByName.mat_pistol_grip.color.set(p.grip);
        if (matByName.mat_pistol_steel) matByName.mat_pistol_steel.color.set(p.steel);
        if (matByName.mat_pistol_tritium) {
            matByName.mat_pistol_tritium.color.set(g);
            setDayEmissive(matByName.mat_pistol_tritium, g, 0.35);
            setNightEmissive(matByName.mat_pistol_tritium, g, 1.55);
        }
    });

    // 1. Ergonomic Grip & Magazine Assembly (Centered at [0, 0, 0])
    const gripGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.044 * S, -0.092 * S], [0.024 * S, -0.084 * S],
        [0.042 * S, 0.056 * S], [-0.038 * S, 0.068 * S],
        [-0.050 * S, 0.008 * S]
    ], L.gripW, 0.007 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.10);
    const gripCore = markNamedPart(makeMesh('pistol_grip_core', gripGeo, matFrame));
    animGroup.add(gripCore);
    gripGeo.dispose();

    const panelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.032 * S, -0.072 * S], [0.014 * S, -0.066 * S],
        [0.028 * S, 0.034 * S], [-0.024 * S, 0.042 * S]
    ], 0.008 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 2 }), 0.08);
    for (const sx of [-1, 1]) {
        const panel = makeMesh(`pistol_grip_panel_${sx > 0 ? 'l' : 'r'}`, panelGeo, matGrip);
        panel.position.set(sx * (L.gripW * 0.5 + 0.002 * S), 0, 0);
        animGroup.add(panel);
    }
    panelGeo.dispose();

    const backstrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.gripW * 0.72, 0.132 * S, 0.016 * S, 0.006 * S, 2, 2.5));
    const backstrap = makeMesh('pistol_grip_backstrap', backstrapGeo, matGrip);
    backstrap.position.set(0, -0.012 * S, -0.042 * S);
    backstrap.rotation.x = L.gripTiltRad;
    animGroup.add(backstrap);
    backstrapGeo.dispose();

    const magPivot = markNamedPart(mountPivotAtLocal('magazine_pivot', animGroup, [0, -0.088 * S, -0.010 * S], {
        role: 'magazine_slide', kind: 'prismatic_slide', axes: ['y'], limitsMeters: { y: [-0.085 * S, 0] }, defaultOpenRatio: 0
    }));
    const magBodyGeo = makeRoundedBox(L.gripW * 0.72, 0.045 * S, 0.052 * S, 0.005 * S, 2, 2.4);
    const magBody = makeMesh('pistol_mag_body', magBodyGeo, matSteel);
    magBody.position.set(0, 0.016 * S, 0.002 * S);
    magPivot.add(magBody);
    magBodyGeo.dispose();

    const magBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.gripW * 1.06, 0.024 * S, 0.076 * S, 0.006 * S, 2, 2.5));
    const magBase = markNamedPart(makeMesh('pistol_mag_baseplate', magBaseGeo, matGrip));
    magBase.position.set(0, -0.008 * S, 0.004 * S);
    magPivot.add(magBase);
    magBaseGeo.dispose();

    // 2. Lower Polymer Frame, Beavertail, Picatinny Rail & Trigger Guard
    const frameLen = L.frameFrontZ - L.frameRearZ;
    const frameGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.frameW, L.frameH, frameLen, 0.008 * S, 2, 2.6));
    const frameMesh = markNamedPart(makeMesh('pistol_frame_lower', frameGeo, matFrame));
    frameMesh.position.set(0, L.frameCenterY, (L.frameRearZ + L.frameFrontZ) * 0.5);
    animGroup.add(frameMesh);
    frameGeo.dispose();

    const beaverGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.084 * S, 0.076 * S], [-0.044 * S, 0.056 * S],
        [-0.042 * S, 0.088 * S], [-0.076 * S, 0.088 * S]
    ], L.frameW * 0.84, 0.005 * S, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 2 }), 0.10);
    const beaverMesh = makeMesh('pistol_beavertail', beaverGeo, matFrame);
    animGroup.add(beaverMesh);
    beaverGeo.dispose();

    const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0.022 * S, -0.004 * S], [0.098 * S, -0.004 * S],
        [0.112 * S, 0.056 * S], [0.096 * S, 0.056 * S],
        [0.086 * S, 0.010 * S], [0.026 * S, 0.010 * S]
    ], 0.020 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 2 }), 0.10);
    const guardMesh = markNamedPart(makeMesh('pistol_trigger_guard', guardGeo, matFrame));
    animGroup.add(guardMesh);
    guardGeo.dispose();

    const triggerPivot = markNamedPart(mountPivotAtLocal('trigger_pivot', animGroup, [0, 0.050 * S, 0.068 * S], {
        role: 'trigger_pull', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-28, 0] }
    }));
    const trigGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.004 * S, 0.004 * S], [0.008 * S, 0.004 * S],
        [0.002 * S, -0.020 * S], [0.010 * S, -0.036 * S],
        [-0.002 * S, -0.038 * S], [-0.010 * S, -0.020 * S]
    ], 0.012 * S, 0.0025 * S, { axis: 'x', cornerRadius: 0.002 * S, bevelSegments: 2 }), 0.14);
    const trigMesh = makeMesh('pistol_trigger', trigGeo, matSteel);
    triggerPivot.add(trigMesh);
    trigGeo.dispose();

    const railStartZ = 0.106 * S;
    const railEndZ = L.frameFrontZ - 0.006 * S;
    if (railEndZ > railStartZ + 0.018 * S) {
        const railLen = railEndZ - railStartZ;
        const railBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.frameW * 0.78, 0.012 * S, railLen, 0.003 * S, 2, 2.5));
        const railBase = makeMesh('pistol_dust_cover_rail', railBaseGeo, matSteel);
        railBase.position.set(0, L.frameCenterY - L.frameH * 0.5 - 0.003 * S, (railStartZ + railEndZ) * 0.5);
        animGroup.add(railBase);
        railBaseGeo.dispose();

        const lugCount = Math.max(2, Math.min(4, Math.floor(railLen / (0.018 * S))));
        const lugGeo = makeRoundedBox(L.frameW * 0.86, 0.008 * S, 0.008 * S, 0.002 * S, 1, 2.4);
        for (let i = 0; i < lugCount; i++) {
            const zLug = railStartZ + ((i + 0.5) / lugCount) * railLen;
            const lug = makeMesh(`pistol_rail_lug_${i + 1}`, lugGeo, matFrame);
            lug.position.set(0, L.frameCenterY - L.frameH * 0.5 - 0.008 * S, zLug);
            animGroup.add(lug);
        }
        lugGeo.dispose();
    }

    // 3. Fixed Inner Barrel, Chamber, Recoil Guide Rod & Rear Hammer
    const barrelStartZ = 0.005 * S;
    const barrelSpan = L.barrelTipZ - barrelStartZ;
    const barrelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rBarrel, 0], [L.rBarrel, barrelSpan - 0.004 * S],
        [L.rBarrel * 0.92, barrelSpan], [L.rBarrel * 0.58, barrelSpan],
        [L.rBarrel * 0.58, barrelSpan - 0.016 * S], [0, barrelSpan - 0.016 * S]
    ], 14), 0.12);
    const barrelMesh = markNamedPart(makeMesh('pistol_barrel_outer', barrelGeo, matSteel));
    barrelMesh.rotation.x = Math.PI * 0.5;
    barrelMesh.position.set(0, L.barrelY, barrelStartZ);
    animGroup.add(barrelMesh);
    barrelGeo.dispose();

    const boreCapGeo = makeLatheProfile([[0, 0], [L.rBarrel * 0.54, 0], [L.rBarrel * 0.54, 0.004 * S], [0, 0.004 * S]], 10);
    const boreCap = makeMesh('pistol_muzzle_bore', boreCapGeo, matBore, false);
    boreCap.rotation.x = Math.PI * 0.5;
    boreCap.position.set(0, L.barrelY, L.barrelTipZ - 0.014 * S);
    animGroup.add(boreCap);
    boreCapGeo.dispose();

    const chamberGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.slideW * 0.78, 0.032 * S, 0.054 * S, 0.004 * S, 2, 2.5));
    const chamberMesh = makeMesh('pistol_chamber_block', chamberGeo, matSteel);
    chamberMesh.position.set(0, L.barrelY + 0.002 * S, 0.036 * S);
    animGroup.add(chamberMesh);
    chamberGeo.dispose();

    const guideGeo = makeLatheProfile([[0, 0], [L.rGuide, 0], [L.rGuide, 0.024 * S], [L.rGuide * 0.7, 0.028 * S], [0, 0.028 * S]], 10);
    const guideRod = makeMesh('pistol_guide_rod', guideGeo, matSteel);
    guideRod.rotation.x = Math.PI * 0.5;
    guideRod.position.set(0, L.slideBottomY + 0.008 * S, L.slideFrontZ - 0.018 * S);
    animGroup.add(guideRod);
    guideGeo.dispose();

    const hammerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.018 * S, -0.010 * S], [0.004 * S, -0.010 * S],
        [0.004 * S, 0.014 * S], [-0.014 * S, 0.022 * S], [-0.024 * S, 0.012 * S]
    ], 0.018 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.003 * S, bevelSegments: 2 }), 0.14);
    const hammerMesh = markNamedPart(makeMesh('pistol_hammer', hammerGeo, matSteel));
    hammerMesh.position.set(0, L.slideBottomY + 0.012 * S, L.slideRearZ - 0.002 * S);
    animGroup.add(hammerMesh);
    hammerGeo.dispose();

    // 4. Prismatic Recoil Slide Assembly (-Z blowback)
    const slidePivot = markNamedPart(mountPivotAtLocal('recoil_slide_pivot', animGroup, [0, L.slideCenterY, L.slideCenterZ], {
        role: 'recoil_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [-L.recoilStroke, 0] }, defaultOpenRatio: slideBlowback
    }));
    const slideOffset = makeOffsetGroup(slidePivot, 'recoil_slide_offset', {
        rot: [0, 0, 0], pos: [0, 0, -slideBlowback * L.recoilStroke]
    });

    const sw = L.slideW * 0.5;
    const sh = L.slideH * 0.5;
    const slideProfile = [
        [-sw, -sh], [sw, -sh], [sw, sh * 0.55],
        [sw * 0.72, sh], [-sw * 0.72, sh], [-sw, sh * 0.55]
    ];
    const slideGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(slideProfile, L.slideLen, 0.005 * S, {
        axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 2
    }), 0.16);
    const slideMesh = markNamedPart(makeMesh('pistol_slide_main', slideGeo, matSlide));
    slideOffset.add(slideMesh);
    slideGeo.dispose();

    const ejectGeo = makeRecessedPanel(0.010 * S, 0.026 * S, 0.056 * S, 0.004 * S, 0.006 * S, 0.002 * S, { upAxis: '+x' });
    const ejectMesh = makeMesh('pistol_ejection_recess', ejectGeo, matBore);
    ejectMesh.position.set(sw + 0.001 * S, 0.004 * S, 0.036 * S - L.slideCenterZ);
    slideOffset.add(ejectMesh);
    ejectGeo.dispose();

    // Chunky Front & Rear Cocking Serrations (both sides, proud by >= 4.5mm)
    const serrGeo = makeRoundedBox(0.006 * S, L.slideH * 0.62, 0.0055 * S, 0.0015 * S, 1, 2.4);
    for (const sx of [-1, 1]) {
        for (let i = 0; i < 4; i++) {
            const zRear = -L.slideLen * 0.5 + (0.018 + i * 0.0115) * S;
            const sr = makeMesh(`pistol_serration_r_${sx > 0 ? 'l' : 'r'}_${i + 1}`, serrGeo, matSteel);
            sr.position.set(sx * (sw + 0.0022 * S), -0.002 * S, zRear);
            slideOffset.add(sr);
        }
        for (let i = 0; i < 3; i++) {
            const zFront = L.slideLen * 0.5 - (0.022 + i * 0.0115) * S;
            const sf = makeMesh(`pistol_serration_f_${sx > 0 ? 'l' : 'r'}_${i + 1}`, serrGeo, matSteel);
            sf.position.set(sx * (sw + 0.0022 * S), -0.002 * S, zFront);
            slideOffset.add(sf);
        }
    }
    serrGeo.dispose();

    // Tritium 3-Dot Iron Sights (Unobstructed bore corridor, visible on Back 3/4)
    const rearSightGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.014 * S, 0.016 * S, 0.0025 * S, 2, 2.5));
    const dotGeo = new THREE.SphereGeometry(0.0032 * S, 8, 6);
    const rearSightZ = -L.slideLen * 0.5 + 0.016 * S;
    for (const sx of [-1, 1]) {
        const rs = makeMesh(`pistol_sight_rear_${sx > 0 ? 'l' : 'r'}`, rearSightGeo, matFrame);
        rs.position.set(sx * 0.013 * S, sh + 0.005 * S, rearSightZ);
        slideOffset.add(rs);
        const dot = makeMesh(`pistol_tritium_rear_${sx > 0 ? 'l' : 'r'}`, dotGeo, matTritium, false);
        dot.position.set(sx * 0.013 * S, sh + 0.007 * S, rearSightZ - 0.0075 * S);
        slideOffset.add(dot);
    }
    rearSightGeo.dispose();

    const frontSightZ = L.slideLen * 0.5 - 0.016 * S;
    const frontSightGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.009 * S, 0.015 * S, 0.018 * S, 0.0025 * S, 2, 2.5));
    const frontSight = makeMesh('pistol_sight_front', frontSightGeo, matFrame);
    frontSight.position.set(0, sh + 0.0055 * S, frontSightZ);
    slideOffset.add(frontSight);
    frontSightGeo.dispose();

    const frontDot = makeMesh('pistol_tritium_front', dotGeo, matTritium, false);
    frontDot.position.set(0, sh + 0.008 * S, frontSightZ - 0.0082 * S);
    slideOffset.add(frontDot);
    dotGeo.dispose();

    // High-Contrast Tactical Slide Stencil Decal (Left / -X unobstructed outer face)
    const slideDecalMat = makeCanvasDecal('mat_pistol_stencil', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.strokeStyle = '#D8E0EA';
        ctx2d.lineWidth = 5;
        ctx2d.strokeRect(14, 24, w - 28, h - 48);
        ctx2d.fillStyle = '#E6EDF5';
        ctx2d.font = 'bold 42px monospace';
        ctx2d.textAlign = 'left';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('OP-9X TACTICAL', 30, h * 0.44, w - 60);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(30, h * 0.68, w * 0.36, 10);
        ctx2d.fillStyle = '#AAB4C2';
        ctx2d.font = 'bold 24px monospace';
        ctx2d.textAlign = 'right';
        ctx2d.fillText('9MM', w - 30, h * 0.72, 120);
    }, { width: 512, height: 128, roughness: 0.36, metalness: 0.25 });
    mountSurfaceDecal('pistol_slide_stencil', slideMesh, slideDecalMat, [L.slideLen * 0.42, L.slideH * 0.46], {
        face: '-x', surfaceOffset: 0.0045 * S, offsetUV: [0.008 * S, 0], parent: slideOffset
    });

    // 5. Chunky 1.5x Tactical Controls, Pins & Rivets
    const stopGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.009 * S, 0.011 * S, 0.036 * S, 0.003 * S, 2, 2.5));
    const slideStop = makeMesh('pistol_slide_stop_l', stopGeo, matSteel);
    slideStop.position.set(L.frameW * 0.5 + 0.003 * S, L.frameCenterY + 0.010 * S, 0.012 * S);
    animGroup.add(slideStop);
    stopGeo.dispose();

    const safetyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.010 * S, 0.013 * S, 0.024 * S, 0.003 * S, 2, 2.5));
    for (const sx of [-1, 1]) {
        const saf = makeMesh(`pistol_safety_${sx > 0 ? 'l' : 'r'}`, safetyGeo, matSteel);
        saf.position.set(sx * (L.frameW * 0.5 + 0.003 * S), L.frameCenterY + 0.012 * S, -0.042 * S);
        animGroup.add(saf);
    }
    safetyGeo.dispose();

    const magRelGeo = makeRoundedBox(0.012 * S, 0.014 * S, 0.014 * S, 0.003 * S, 2, 2.5);
    const magRel = makeMesh('pistol_mag_release', magRelGeo, matSteel);
    magRel.position.set(L.gripW * 0.5 + 0.003 * S, 0.022 * S, 0.018 * S);
    animGroup.add(magRel);
    magRelGeo.dispose();

    const pinGeo = new THREE.CylinderGeometry(L.rPin, L.rPin, L.frameW + 0.008 * S, 8);
    pinGeo.rotateZ(Math.PI * 0.5);
    for (const [idx, zPin] of [0.044 * S, 0.088 * S].entries()) {
        const pin = makeMesh(`pistol_takedown_pin_${idx + 1}`, pinGeo, matSteel);
        pin.position.set(0, L.frameCenterY + 0.002 * S, zPin);
        animGroup.add(pin);
    }
    pinGeo.dispose();

    // 6. Structural Attachments (Suppressor OR Reflex Optic + Underbarrel Laser)
    if (L.hasSuppressor) {
        const supGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [L.rBarrel * 1.15, 0], [L.rBarrel * 1.15, 0.012 * S],
            [L.rSuppressor, 0.018 * S], [L.rSuppressor, L.suppressorLen - 0.008 * S],
            [L.rSuppressor * 0.88, L.suppressorLen], [L.rBarrel * 0.62, L.suppressorLen],
            [L.rBarrel * 0.62, L.suppressorLen - 0.018 * S], [0, L.suppressorLen - 0.018 * S]
        ], 10), 0.14);
        const supMesh = markNamedPart(makeMesh('pistol_suppressor_body', supGeo, matSlide));
        supMesh.rotation.x = Math.PI * 0.5;
        supMesh.position.set(0, L.barrelY, L.barrelTipZ - 0.006 * S);
        animGroup.add(supMesh);
        supGeo.dispose();

        const collarGeo = makeLatheProfile([
            [L.rSuppressor * 0.96, 0], [L.rSuppressor * 1.12, 0.003 * S],
            [L.rSuppressor * 1.12, 0.013 * S], [L.rSuppressor * 0.96, 0.016 * S]
        ], 10);
        for (const [idx, frac] of [0.22, 0.72].entries()) {
            const col = makeMesh(`pistol_suppressor_ring_${idx + 1}`, collarGeo, matSteel);
            col.rotation.x = Math.PI * 0.5;
            col.position.set(0, L.barrelY, L.barrelTipZ + L.suppressorLen * frac);
            animGroup.add(col);
        }
        collarGeo.dispose();

        const supBoreGeo = makeLatheProfile([[0, 0], [L.rBarrel * 0.58, 0], [L.rBarrel * 0.58, 0.004 * S], [0, 0.004 * S]], 10);
        const supBore = makeMesh('pistol_suppressor_bore', supBoreGeo, matBore, false);
        supBore.rotation.x = Math.PI * 0.5;
        supBore.position.set(0, L.barrelY, L.muzzleZ - 0.016 * S);
        animGroup.add(supBore);
        supBoreGeo.dispose();
    }

    if (L.hasReflexTactical) {
        const opticZ = -L.slideLen * 0.18;
        const baseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.012 * S, 0.056 * S, 0.003 * S, 2, 2.5));
        const opticBase = markNamedPart(makeMesh('pistol_reflex_base', baseGeo, matFrame));
        opticBase.position.set(0, sh + 0.005 * S, opticZ);
        slideOffset.add(opticBase);
        baseGeo.dispose();

        const hoodGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-0.019 * S, 0], [-0.019 * S, 0.030 * S], [-0.011 * S, 0.036 * S],
            [0.011 * S, 0.036 * S], [0.019 * S, 0.030 * S], [0.019 * S, 0],
            [0.013 * S, 0], [0.013 * S, 0.025 * S], [0.008 * S, 0.029 * S],
            [-0.008 * S, 0.029 * S], [-0.013 * S, 0.025 * S], [-0.013 * S, 0]
        ], 0.036 * S, 0.0025 * S, { axis: 'z', cornerRadius: 0.002 * S, bevelSegments: 2 }), 0.14);
        const opticHood = makeMesh('pistol_reflex_hood', hoodGeo, matSlide);
        opticHood.position.set(0, sh + 0.009 * S, opticZ + 0.004 * S);
        slideOffset.add(opticHood);
        hoodGeo.dispose();

        const lensGeo = makeRoundedBox(0.024 * S, 0.023 * S, 0.003 * S, 0.001 * S, 1, 2.2);
        const opticLens = makeMesh('pistol_reflex_lens', lensGeo, matGlass, false);
        opticLens.position.set(0, sh + 0.024 * S, opticZ + 0.010 * S);
        slideOffset.add(opticLens);
        lensGeo.dispose();

        const reticleGeo = new THREE.SphereGeometry(0.0028 * S, 8, 6);
        const reticle = makeMesh('pistol_reflex_dot', reticleGeo, matTritium, false);
        reticle.position.set(0, sh + 0.024 * S, opticZ + 0.006 * S);
        slideOffset.add(reticle);
        reticleGeo.dispose();

        // Underbarrel Tactical Laser / Light Module
        const laserZ = L.frameFrontZ - 0.034 * S;
        const laserY = L.frameCenterY - L.frameH * 0.5 - 0.018 * S;
        const laserGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.030 * S, 0.068 * S, 0.006 * S, 2, 2.6));
        const laserBox = markNamedPart(makeMesh('pistol_laser_module', laserGeo, matFrame));
        laserBox.position.set(0, laserY, laserZ);
        animGroup.add(laserBox);
        laserGeo.dispose();

        const bezelGeo = makeLatheProfile([
            [0, 0], [0.011 * S, 0], [0.011 * S, 0.012 * S], [0.007 * S, 0.014 * S], [0, 0.014 * S]
        ], 10);
        const bezel = makeMesh('pistol_laser_bezel', bezelGeo, matSteel);
        bezel.rotation.x = Math.PI * 0.5;
        bezel.position.set(0, laserY, laserZ + 0.030 * S);
        animGroup.add(bezel);
        bezelGeo.dispose();

        const emitterGeo = new THREE.SphereGeometry(0.0055 * S, 8, 6);
        const emitter = makeMesh('pistol_laser_lens', emitterGeo, matTritium, false);
        emitter.position.set(0, laserY, laserZ + 0.042 * S);
        animGroup.add(emitter);
        emitterGeo.dispose();
    }

    // 7. Strongly-Bound Sockets & Analytical Colliders
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('muzzle_fx', animGroup, [0, L.barrelY, L.muzzleZ], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addSocket('optic_rail', slideOffset, [0, sh + 0.004 * S, -L.slideLen * 0.18], [0, 0, 0], { accepts: ['prop_small'] });
    addSocket('underbarrel_slot', animGroup, [0, L.frameCenterY - L.frameH * 0.5 - 0.012 * S, L.frameFrontZ - 0.032 * S], [0, 0, 0], { accepts: ['prop_small'] });

    const upperLen = L.muzzleZ - L.frameRearZ;
    addCollider({
        name: 'col_pistol_upper', type: 'box', parentNode: animGroup,
        center: [0, 0.104 * S, (L.frameRearZ + L.muzzleZ) * 0.5],
        halfExtents: [L.slideW * 0.60, 0.048 * S, upperLen * 0.5],
        layer: 'equipment'
    });
    addCollider({
        name: 'col_pistol_grip', type: 'box', parentNode: animGroup,
        center: [0, -0.016 * S, -0.006 * S],
        rot: [L.gripTiltRad, 0, 0],
        halfExtents: [L.gripW * 0.58, 0.088 * S, 0.036 * S],
        layer: 'equipment'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}