// Asset: tactical_silenced_pistol | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: #4 handheld_weapon (ranged_firearm) | Rig: handheld_showcase | Pivot: grip-center [0,0,0]
// Zero-obstruction +Z bore corridor, prismatic -Z recoil_slide_pivot, modular optic & LAM rails.

export const meta = {
    id: 'tactical_silenced_pistol',
    name: 'Tactical Silenced Pistol',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.42, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_ranged', 'recoil_slide', 'suppressor_modular', 'tactical_rail'],
    sceneTags: ['weapon', 'pistol', 'firearm', 'tactical', 'silenced', 'stealth', 'scifi_trooper', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        finish: { type: 'select', group: 'style', default: 'matte_ops', options: ['matte_ops', 'desert_fde', 'arctic_ghost'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        suppressorLength: { type: 'number', group: 'proportion', default: 0.24, min: 0.14, max: 0.34, step: 0.04 },
        hasReflexOptic: { type: 'boolean', group: 'structure', default: true },
        hasLaserModule: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Spec-Ops Whisper', values: { finish: 'matte_ops', accentColor: '', suppressorLength: 0.24, hasReflexOptic: true, hasLaserModule: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Covert Pocket', values: { finish: 'matte_ops', accentColor: '', suppressorLength: 0.14, hasReflexOptic: false, hasLaserModule: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Heavy Recon MK-II', values: { finish: 'desert_fde', accentColor: '', suppressorLength: 0.34, hasReflexOptic: true, hasLaserModule: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night-Ops Tritium', values: { finish: 'matte_ops', accentColor: '#00E5FF', suppressorLength: 0.26, hasReflexOptic: true, hasLaserModule: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Arctic Iron-Sight', values: { finish: 'arctic_ghost', accentColor: '#FF9E2C', suppressorLength: 0.28, hasReflexOptic: false, hasLaserModule: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['subsonic_9mm_round', 'tactical_ammo_crate', 'specops_chibi_agent', 'tactical_combat_knife'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, lodSeg, strictLayout,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal,
        inferEquipmentRoleProfile, makeRoundedBox, makeBeveledExtrude,
        makeRecessedPanel, makeLatheProfile, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const finish = pick(options.finish, ['matte_ops', 'desert_fde', 'arctic_ghost'], 'matte_ops');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const suppressorLength = clamp(options.suppressorLength, 0.14, 0.34, 0.24);
    const hasReflexOptic = options.hasReflexOptic !== undefined ? Boolean(options.hasReflexOptic) : true;
    const hasLaserModule = options.hasLaserModule !== undefined ? Boolean(options.hasLaserModule) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ finish, accentColor, suppressorLength, hasReflexOptic, hasLaserModule, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({
        id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity: 'epic', hostRoleTrack: 'scifi_trooper'
    });

    const PALETTES = {
        matte_ops: {
            slide: '#363D47', frame: '#282D35', grip: '#1D2127', supp: '#2E343D',
            steel: '#9AA6B4', brass: '#D4A24C', glass: '#6AD4F5', glow: '#39FF88'
        },
        desert_fde: {
            slide: '#8C7A62', frame: '#B39B7A', grip: '#4A4035', supp: '#5A5045',
            steel: '#98A2AE', brass: '#D4A24C', glass: '#8FD3F4', glow: '#FF9E2C'
        },
        arctic_ghost: {
            slide: '#CFD7E0', frame: '#DCE3EC', grip: '#3A414A', supp: '#4B535E',
            steel: '#B8C4D0', brass: '#D4A24C', glass: '#8FD3F4', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[finish] || PALETTES.matte_ops;
    const glowHex = resolveHex(accentColor, pal.glow);

    const suppStartZ = 0.228 * S;
    const suppLen = suppressorLength * S;
    const muzzleZ = suppStartZ + suppLen;

    const L = strictLayout({
        S,
        gripW: 0.046 * S,
        gripH: 0.142 * S,
        gripD: 0.068 * S,
        frameW: 0.050 * S,
        frameH: 0.050 * S,
        frameD: 0.246 * S,
        frameY: 0.062 * S,
        frameZ: 0.062 * S,
        slideW: 0.054 * S,
        slideH: 0.052 * S,
        slideD: 0.252 * S,
        slideY: 0.112 * S,
        slideZ: 0.058 * S,
        recoilStroke: 0.048 * S,
        barrelY: 0.114 * S,
        rBarrel: 0.0155 * S,
        rCollar: 0.0225 * S,
        rSupp: 0.0265 * S,
        suppStartZ,
        suppLen,
        muzzleZ,
        railY: 0.032 * S,
        railZ: 0.140 * S,
        hasReflexOptic,
        hasLaserModule
    });

    const matSlide = makeMat('mat_pistol_slide', 'primary_surface', {
        color: pal.slide, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.86,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matFrame = makeMat('mat_pistol_frame', 'primary_surface', {
        color: pal.frame, roughness: 0.54, metalness: 0.12, microKind: 'rubber'
    });
    const matGrip = makeMat('mat_pistol_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.86, metalness: 0.02, microKind: 'knurled_grip'
    });
    const matSupp = makeMat('mat_pistol_supp', 'secondary_trim', {
        color: pal.supp, roughness: 0.38, metalness: 0.48, hdrMetalness: 0.80,
        microKind: 'carbon_weave', weathering: 'subtle'
    });
    const matSteel = makeMat('mat_pistol_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBrass = makeMat('mat_pistol_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
    });
    const matBore = makeMat('mat_pistol_bore', 'secondary_trim', {
        color: '#14171C', roughness: 0.78, metalness: 0.10
    });
    const matGlass = makeMat('mat_pistol_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.16,
        transparent: true, opacity: 0.38, depthWrite: false
    });
    const matEmissive = makeMat('mat_pistol_emissive', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.finish] || PALETTES.matte_ops;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pistol_slide) matByName.mat_pistol_slide.color.set(p.slide);
        if (matByName.mat_pistol_frame) matByName.mat_pistol_frame.color.set(p.frame);
        if (matByName.mat_pistol_grip) matByName.mat_pistol_grip.color.set(p.grip);
        if (matByName.mat_pistol_supp) matByName.mat_pistol_supp.color.set(p.supp);
        if (matByName.mat_pistol_steel) matByName.mat_pistol_steel.color.set(p.steel);
        if (matByName.mat_pistol_emissive) {
            matByName.mat_pistol_emissive.color.set(g);
            setDayEmissive(matByName.mat_pistol_emissive, g, 0.30);
            setNightEmissive(matByName.mat_pistol_emissive, g, 1.55);
        }
    });

    // ---- 1. Ergonomic Pistol Grip & Extended Magwell (Centered at [0, 0, 0]) ----
    const gripGroup = markNamedPart(makeGroup('pistol_grip_assembly'));
    animGroup.add(gripGroup);

    const gripProfile = [
        [-0.044 * S, -0.098 * S],
        [0.022 * S, -0.088 * S],
        [0.036 * S, 0.042 * S],
        [-0.028 * S, 0.056 * S],
        [-0.052 * S, 0.024 * S]
    ];
    const gripCoreGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(gripProfile, L.gripW, 0.008 * S, {
        axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2
    }), 0.10);
    const gripCore = markNamedPart(makeMesh('pistol_grip_core', gripCoreGeo, matFrame));
    gripGroup.add(gripCore);
    gripCoreGeo.dispose();

    const gripPanelProfile = [
        [-0.036 * S, -0.076 * S],
        [0.016 * S, -0.068 * S],
        [0.026 * S, 0.026 * S],
        [-0.024 * S, 0.034 * S]
    ];
    const gripPanelGeo = makeBeveledExtrude(gripPanelProfile, 0.010 * S, 0.0035 * S, {
        axis: 'x', cornerRadius: 0.007 * S, bevelSegments: 2
    });
    for (const sx of [-1, 1]) {
        const panel = makeMesh(`pistol_grip_panel_${sx > 0 ? 'l' : 'r'}`, gripPanelGeo, matGrip);
        panel.position.set(sx * (L.gripW * 0.5 + 0.003 * S), 0, 0);
        gripGroup.add(panel);
    }
    gripPanelGeo.dispose();

    const magwellGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.gripW * 1.24, 0.022 * S, 0.082 * S, 0.006 * S, 2, 2.5));
    const magwell = markNamedPart(makeMesh('pistol_magwell_flare', magwellGeo, matSteel));
    magwell.position.set(0, -0.098 * S, -0.012 * S);
    magwell.rotation.x = 0.14;
    gripGroup.add(magwell);
    magwellGeo.dispose();

    const magBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.gripW * 1.06, 0.028 * S, 0.076 * S, 0.006 * S, 2, 2.4));
    const magBase = markNamedPart(makeMesh('pistol_mag_baseplate', magBaseGeo, matGrip));
    magBase.position.set(0, -0.118 * S, -0.015 * S);
    magBase.rotation.x = 0.14;
    gripGroup.add(magBase);
    magBaseGeo.dispose();

    const lanyardGeo = new THREE.TorusGeometry(0.009 * S, 0.0032 * S, 6, 12);
    const lanyard = makeMesh('pistol_lanyard_loop', lanyardGeo, matSteel);
    lanyard.position.set(0, -0.104 * S, -0.052 * S);
    lanyard.rotation.y = Math.PI * 0.5;
    gripGroup.add(lanyard);
    lanyardGeo.dispose();

    const beavertailGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.078 * S, 0.070 * S],
        [-0.026 * S, 0.044 * S],
        [-0.018 * S, 0.086 * S],
        [-0.068 * S, 0.088 * S]
    ], L.frameW * 0.78, 0.006 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.10);
    const beavertail = makeMesh('pistol_beavertail', beavertailGeo, matFrame);
    gripGroup.add(beavertail);
    beavertailGeo.dispose();

    // ---- 2. Lower Receiver Frame, Trigger Guard, Controls & Underbarrel Rail ----
    const frameGroup = markNamedPart(makeGroup('pistol_lower_frame_group'));
    animGroup.add(frameGroup);

    const frameGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.frameW, L.frameH, L.frameD, 0.009 * S, 2, 2.55));
    const lowerFrame = markNamedPart(makeMesh('pistol_lower_frame', frameGeo, matFrame));
    lowerFrame.position.set(0, L.frameY, L.frameZ);
    frameGroup.add(lowerFrame);
    frameGeo.dispose();

    const guardOuter = [
        [0.020 * S, 0.044 * S],
        [0.106 * S, 0.044 * S],
        [0.102 * S, -0.018 * S],
        [0.024 * S, -0.018 * S]
    ];
    const guardHole = [
        [0.034 * S, 0.032 * S],
        [0.090 * S, 0.032 * S],
        [0.088 * S, -0.004 * S],
        [0.036 * S, -0.004 * S]
    ];
    const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(guardOuter, 0.026 * S, 0.004 * S, {
        axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2, holes: [guardHole]
    }), 0.10);
    const triggerGuard = markNamedPart(makeMesh('pistol_trigger_guard', guardGeo, matFrame));
    frameGroup.add(triggerGuard);
    guardGeo.dispose();

    const triggerPivot = markNamedPart(mountPivotAtLocal('trigger_pivot', animGroup, [0, 0.036 * S, 0.058 * S], {
        role: 'trigger_pull', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 22] }
    }));
    const trigGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.005 * S, 0.002 * S],
        [0.007 * S, 0.002 * S],
        [0.012 * S, -0.026 * S],
        [0.002 * S, -0.034 * S],
        [-0.005 * S, -0.024 * S]
    ], 0.012 * S, 0.0025 * S, { axis: 'x', cornerRadius: 0.003 * S, bevelSegments: 2 }), 0.12);
    const triggerMesh = makeMesh('pistol_trigger_blade', trigGeo, matBrass);
    triggerPivot.add(triggerMesh);
    trigGeo.dispose();

    const railBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.014 * S, 0.082 * S, 0.003 * S, 2, 2.4));
    const railBase = markNamedPart(makeMesh('pistol_underbarrel_rail', railBaseGeo, matSteel));
    railBase.position.set(0, L.railY, L.railZ);
    frameGroup.add(railBase);
    railBaseGeo.dispose();

    const lugGeo = makeRoundedBox(0.035 * S, 0.008 * S, 0.011 * S, 0.002 * S, 1, 2.2);
    for (let i = 0; i < 3; i++) {
        const lug = makeMesh(`pistol_rail_lug_${i}`, lugGeo, matFrame);
        lug.position.set(0, L.railY - 0.006 * S, L.railZ - 0.024 * S + i * 0.024 * S);
        frameGroup.add(lug);
    }
    lugGeo.dispose();

    const ctrlLeverGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.014 * S, 0.034 * S, 0.004 * S, 2, 2.4));
    const slideStop = makeMesh('pistol_slide_stop', ctrlLeverGeo, matSteel);
    slideStop.position.set(L.frameW * 0.5 + 0.004 * S, L.frameY + 0.016 * S, 0.028 * S);
    frameGroup.add(slideStop);
    ctrlLeverGeo.dispose();

    const takedownGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.014 * S, 0.022 * S, 0.004 * S, 2, 2.4));
    const takedown = makeMesh('pistol_takedown_lever', takedownGeo, matBrass);
    takedown.position.set(L.frameW * 0.5 + 0.004 * S, L.frameY + 0.006 * S, 0.092 * S);
    frameGroup.add(takedown);
    takedownGeo.dispose();

    const magRelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.015 * S, 0.016 * S, 0.004 * S, 2, 2.4));
    const magRelease = makeMesh('pistol_mag_release', magRelGeo, matBrass);
    magRelease.position.set(L.gripW * 0.5 + 0.005 * S, 0.026 * S, 0.014 * S);
    frameGroup.add(magRelease);
    magRelGeo.dispose();

    const rPin = 0.0055 * S;
    const pinGeo = new THREE.CylinderGeometry(rPin, rPin, L.frameW + 0.008 * S, 8);
    pinGeo.rotateZ(Math.PI * 0.5);
    for (const [idx, pz] of [0.006 * S, 0.068 * S].entries()) {
        const pin = makeMesh(`pistol_frame_pin_${idx}`, pinGeo, matSteel);
        pin.position.set(0, L.frameY - 0.004 * S, pz);
        frameGroup.add(pin);
    }
    pinGeo.dispose();

    const hammerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.020 * S, -0.012 * S],
        [0.010 * S, -0.012 * S],
        [0.012 * S, 0.018 * S],
        [-0.014 * S, 0.022 * S],
        [-0.024 * S, 0.008 * S]
    ], 0.018 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 2 }), 0.12);
    const hammer = markNamedPart(makeMesh('pistol_hammer_hood', hammerGeo, matSteel));
    hammer.position.set(0, L.frameY + 0.028 * S, -0.056 * S);
    frameGroup.add(hammer);
    hammerGeo.dispose();

    // ---- 3. Reciprocating Upper Slide (prismatic_slide along -Z) ----
    const recoilSlidePivot = markNamedPart(mountPivotAtLocal('recoil_slide_pivot', animGroup, [0, L.slideY, L.slideZ], {
        role: 'recoil_slide', kind: 'prismatic_slide', order: 'XYZ', axes: ['z'],
        limitsMeters: { z: [-L.recoilStroke, 0] }, defaultOpenRatio: 0
    }));

    const sw = L.slideW * 0.5;
    const sh = L.slideH * 0.5;
    const slideSection = [
        [-sw, -sh],
        [sw, -sh],
        [sw, sh * 0.42],
        [sw * 0.72, sh],
        [-sw * 0.72, sh],
        [-sw, sh * 0.42]
    ];
    const slideBodyGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(slideSection, L.slideD, 0.006 * S, {
        axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 2
    }), 0.15);
    const slideBody = markNamedPart(makeMesh('pistol_slide_body', slideBodyGeo, matSlide));
    recoilSlidePivot.add(slideBody);
    slideBodyGeo.dispose();

    const backplateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.slideW * 0.76, L.slideH * 0.78, 0.012 * S, 0.004 * S, 2, 2.4));
    const backplate = markNamedPart(makeMesh('pistol_slide_backplate', backplateGeo, matSteel));
    backplate.position.set(0, 0, -L.slideD * 0.5 - 0.003 * S);
    recoilSlidePivot.add(backplate);
    backplateGeo.dispose();

    const ejectGeo = bakeConvexEdgeHighlight(makeRecessedPanel(0.014 * S, 0.028 * S, 0.068 * S, 0.004 * S, 0.008 * S, 0.002 * S, {
        upAxis: '-x'
    }), 0.12);
    const ejectPort = markNamedPart(makeMesh('pistol_ejection_port', ejectGeo, matSteel));
    ejectPort.position.set(-(sw + 0.003 * S), 0.006 * S, 0.008 * S);
    recoilSlidePivot.add(ejectPort);
    ejectGeo.dispose();

    const serrGeo = makeRoundedBox(0.006 * S, 0.032 * S, 0.0065 * S, 0.002 * S, 1, 2.2);
    for (const sx of [-1, 1]) {
        for (let i = 0; i < 4; i++) {
            const ribRear = makeMesh(`pistol_serr_rear_${sx > 0 ? 'l' : 'r'}_${i}`, serrGeo, matFrame);
            ribRear.position.set(sx * (sw + 0.0018 * S), -0.003 * S, -0.096 * S + i * 0.013 * S);
            ribRear.rotation.x = 0.18;
            recoilSlidePivot.add(ribRear);
        }
        for (let i = 0; i < 3; i++) {
            const ribFront = makeMesh(`pistol_serr_fwd_${sx > 0 ? 'l' : 'r'}_${i}`, serrGeo, matFrame);
            ribFront.position.set(sx * (sw + 0.0018 * S), -0.003 * S, 0.066 * S + i * 0.013 * S);
            ribFront.rotation.x = 0.18;
            recoilSlidePivot.add(ribFront);
        }
    }
    serrGeo.dispose();

    // Suppressor-Height Tritium Iron Sights
    const fSightGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.010 * S, 0.022 * S, 0.018 * S, 0.003 * S, 2, 2.4));
    const frontSight = markNamedPart(makeMesh('pistol_sight_front', fSightGeo, matSteel));
    frontSight.position.set(0, sh + 0.010 * S, L.slideD * 0.5 - 0.020 * S);
    recoilSlidePivot.add(frontSight);
    fSightGeo.dispose();

    const tritiumDotGeo = new THREE.SphereGeometry(0.0038 * S, 8, 6);
    const frontDot = makeMesh('pistol_tritium_front', tritiumDotGeo, matEmissive, false);
    frontDot.position.set(0, sh + 0.015 * S, L.slideD * 0.5 - 0.029 * S);
    recoilSlidePivot.add(frontDot);

    const rSightPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.020 * S, 0.016 * S, 0.003 * S, 2, 2.4));
    for (const sx of [-1, 1]) {
        const post = makeMesh(`pistol_sight_rear_${sx > 0 ? 'l' : 'r'}`, rSightPostGeo, matSteel);
        post.position.set(sx * 0.012 * S, sh + 0.009 * S, -L.slideD * 0.5 + 0.018 * S);
        recoilSlidePivot.add(post);

        const rDot = makeMesh(`pistol_tritium_rear_${sx > 0 ? 'l' : 'r'}`, tritiumDotGeo, matEmissive, false);
        rDot.position.set(sx * 0.012 * S, sh + 0.013 * S, -L.slideD * 0.5 + 0.009 * S);
        recoilSlidePivot.add(rDot);
    }
    rSightPostGeo.dispose();
    tritiumDotGeo.dispose();

    // 512px Tactical Slide Engraving Decal (+X unobstructed left flank)
    const slideDecalMat = makeCanvasDecal('mat_pistol_slide_decal', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(12, 16, w - 24, h - 32);
        ctx2d.fillStyle = '#E6EDF5';
        ctx2d.font = 'bold 54px monospace';
        ctx2d.textAlign = 'left';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('MK-IV 9MM', 32, h * 0.44, w - 120);
        ctx2d.fillStyle = '#D4A24C';
        ctx2d.font = 'bold 30px monospace';
        ctx2d.fillText('SPEC-OPS // 047', 32, h * 0.74, w - 120);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(w - 72, h * 0.28, 36, h * 0.44);
    }, { width: 512, height: 128, roughness: 0.34, metalness: 0.25 });
    mountSurfaceDecal('pistol_slide_markings', slideBody, slideDecalMat, [0.092 * S, 0.023 * S], {
        face: '+x', surfaceOffset: 0.0045 * S, offsetUV: [0.008 * S, 0.002 * S], conformToSurface: 'auto', parent: recoilSlidePivot
    });

    // ---- 4. Threaded Barrel & Tactical Suppressor (+Z Bore Axis, Zero Obstruction) ----
    const suppGroup = markNamedPart(makeGroup('pistol_suppressor_assembly'));
    animGroup.add(suppGroup);

    const segBarrel = lodSeg(18, 12);
    const barrelLen = 0.056 * S;
    const barrelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rBarrel, 0],
        [L.rBarrel, barrelLen * 0.65],
        [L.rBarrel * 1.12, barrelLen * 0.72],
        [L.rBarrel * 1.12, barrelLen * 0.94],
        [L.rBarrel * 0.85, barrelLen],
        [0, barrelLen]
    ], segBarrel), 0.12);
    barrelGeo.rotateX(Math.PI * 0.5);
    const barrelStub = markNamedPart(makeMesh('pistol_barrel_stub', barrelGeo, matSteel));
    barrelStub.position.set(0, L.barrelY, L.slideZ + L.slideD * 0.5 - 0.024 * S);
    suppGroup.add(barrelStub);
    barrelGeo.dispose();

    const collarLen = 0.032 * S;
    const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rCollar * 0.86, 0],
        [L.rCollar, collarLen * 0.18],
        [L.rCollar, collarLen * 0.82],
        [L.rCollar * 0.92, collarLen],
        [0, collarLen]
    ], segBarrel), 0.14);
    collarGeo.rotateX(Math.PI * 0.5);
    const qdCollar = markNamedPart(makeMesh('pistol_supp_qd_collar', collarGeo, matBrass));
    qdCollar.position.set(0, L.barrelY, L.suppStartZ - 0.022 * S);
    suppGroup.add(qdCollar);
    collarGeo.dispose();

    const suppGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rSupp * 0.88, 0],
        [L.rSupp, 0.010 * S],
        [L.rSupp, L.suppLen * 0.34],
        [L.rSupp * 0.94, L.suppLen * 0.37],
        [L.rSupp * 0.94, L.suppLen * 0.43],
        [L.rSupp, L.suppLen * 0.46],
        [L.rSupp, L.suppLen * 0.88],
        [L.rSupp * 0.90, L.suppLen * 0.96],
        [L.rSupp * 0.78, L.suppLen],
        [0, L.suppLen]
    ], lodSeg(20, 12)), 0.14);
    suppGeo.rotateX(Math.PI * 0.5);
    const suppBody = markNamedPart(makeMesh('pistol_supp_body', suppGeo, matSupp));
    suppBody.position.set(0, L.barrelY, L.suppStartZ);
    suppGroup.add(suppBody);
    suppGeo.dispose();

    // Octagonal Tactical Suppressor Heat Shroud Ribs
    const rShroud = L.rSupp * 1.10;
    const octPts = [];
    for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2 + Math.PI / 8;
        octPts.push([Math.cos(ang) * rShroud, Math.sin(ang) * rShroud]);
    }
    const shroudGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(octPts, L.suppLen * 0.36, 0.004 * S, {
        axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 2
    }), 0.12);
    const suppShroud = markNamedPart(makeMesh('pistol_supp_shroud', shroudGeo, matSlide));
    suppShroud.position.set(0, L.barrelY, L.suppStartZ + L.suppLen * 0.24);
    suppGroup.add(suppShroud);
    shroudGeo.dispose();

    const endcapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rSupp * 0.86, 0],
        [L.rSupp * 0.86, 0.010 * S],
        [L.rSupp * 0.68, 0.014 * S],
        [0, 0.014 * S]
    ], segBarrel), 0.12);
    endcapGeo.rotateX(Math.PI * 0.5);
    const suppEndcap = markNamedPart(makeMesh('pistol_supp_endcap', endcapGeo, matSteel));
    suppEndcap.position.set(0, L.barrelY, L.muzzleZ - 0.008 * S);
    suppGroup.add(suppEndcap);
    endcapGeo.dispose();

    const boreGeo = makeLatheProfile([
        [0, 0],
        [L.rBarrel * 0.62, 0],
        [L.rBarrel * 0.62, 0.006 * S],
        [0, 0.006 * S]
    ], 12);
    boreGeo.rotateX(Math.PI * 0.5);
    const suppBore = makeMesh('pistol_supp_bore', boreGeo, matBore, false);
    suppBore.position.set(0, L.barrelY, L.muzzleZ + 0.001 * S);
    suppGroup.add(suppBore);
    boreGeo.dispose();

    // ---- 5. Modular Top Reflex Optic (hasReflexOptic structure knob) ----
    if (L.hasReflexOptic) {
        const opticGroup = markNamedPart(makeGroup('pistol_reflex_optic'));
        opticGroup.position.set(0, sh + 0.002 * S, -0.026 * S);
        recoilSlidePivot.add(opticGroup);

        const baseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.014 * S, 0.068 * S, 0.004 * S, 2, 2.4));
        const opticBase = makeMesh('pistol_optic_base', baseGeo, matFrame);
        opticBase.position.set(0, 0.007 * S, 0);
        opticGroup.add(opticBase);
        baseGeo.dispose();

        const hoodOuter = [
            [-0.022 * S, 0],
            [0.022 * S, 0],
            [0.020 * S, 0.032 * S],
            [0.012 * S, 0.038 * S],
            [-0.012 * S, 0.038 * S],
            [-0.020 * S, 0.032 * S]
        ];
        const hoodHole = [
            [-0.015 * S, 0.005 * S],
            [0.015 * S, 0.005 * S],
            [0.014 * S, 0.028 * S],
            [-0.014 * S, 0.028 * S]
        ];
        const hoodGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hoodOuter, 0.028 * S, 0.0035 * S, {
            axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 2, holes: [hoodHole]
        }), 0.14);
        const opticHood = makeMesh('pistol_optic_hood', hoodGeo, matSlide);
        opticHood.position.set(0, 0.011 * S, 0.012 * S);
        opticGroup.add(opticHood);
        hoodGeo.dispose();

        const lensGeo = makeRoundedBox(0.029 * S, 0.024 * S, 0.004 * S, 0.0015 * S, 1, 2.2);
        const opticLens = makeMesh('pistol_optic_lens', lensGeo, matGlass, false);
        opticLens.position.set(0, 0.028 * S, 0.012 * S);
        opticGroup.add(opticLens);
        lensGeo.dispose();

        const reticleGeo = new THREE.SphereGeometry(0.0032 * S, 8, 6);
        const reticle = makeMesh('pistol_optic_reticle', reticleGeo, matEmissive, false);
        reticle.position.set(0, 0.028 * S, 0.012 * S);
        opticGroup.add(reticle);
        reticleGeo.dispose();

        const rTurret = 0.0065 * S;
        const turretGeo = makeLatheProfile([
            [0, 0], [rTurret, 0], [rTurret, 0.009 * S], [rTurret * 0.78, 0.011 * S], [0, 0.011 * S]
        ], 12);
        const turretTop = makeMesh('pistol_optic_turret_top', turretGeo, matBrass);
        turretTop.position.set(0.008 * S, 0.012 * S, -0.016 * S);
        opticGroup.add(turretTop);

        turretGeo.rotateZ(-Math.PI * 0.5);
        const turretSide = makeMesh('pistol_optic_turret_side', turretGeo, matBrass);
        turretSide.position.set(0.020 * S, 0.008 * S, -0.014 * S);
        opticGroup.add(turretSide);
        turretGeo.dispose();
    }

    // ---- 6. Modular Underbarrel Laser / Flashlight LAM (hasLaserModule structure knob) ----
    if (L.hasLaserModule) {
        const lamGroup = markNamedPart(makeGroup('pistol_laser_module'));
        lamGroup.position.set(0, L.railY - 0.022 * S, L.railZ + 0.010 * S);
        animGroup.add(lamGroup);

        const lamBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.036 * S, 0.092 * S, 0.007 * S, 2, 2.5));
        const lamBody = makeMesh('pistol_lam_body', lamBodyGeo, matFrame);
        lamGroup.add(lamBody);
        lamBodyGeo.dispose();

        const rBezel = 0.014 * S;
        const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [rBezel, 0], [rBezel, 0.020 * S], [rBezel * 0.86, 0.024 * S], [0, 0.024 * S]
        ], 14), 0.14);
        bezelGeo.rotateX(Math.PI * 0.5);
        const lightBezel = makeMesh('pistol_lam_light_bezel', bezelGeo, matSteel);
        lightBezel.position.set(0.008 * S, -0.002 * S, 0.042 * S);
        lamGroup.add(lightBezel);
        bezelGeo.dispose();

        const lightLensGeo = new THREE.SphereGeometry(rBezel * 0.72, 10, 8);
        lightLensGeo.scale(1, 1, 0.35);
        const lightLens = makeMesh('pistol_lam_light_lens', lightLensGeo, matGlass, false);
        lightLens.position.set(0.008 * S, -0.002 * S, 0.064 * S);
        lamGroup.add(lightLens);
        lightLensGeo.dispose();

        const rLaser = 0.0068 * S;
        const laserEmitGeo = makeLatheProfile([
            [0, 0], [rLaser, 0], [rLaser, 0.014 * S], [0, 0.014 * S]
        ], 12);
        laserEmitGeo.rotateX(Math.PI * 0.5);
        const laserHousing = makeMesh('pistol_lam_laser_housing', laserEmitGeo, matBrass);
        laserHousing.position.set(-0.011 * S, 0.002 * S, 0.042 * S);
        lamGroup.add(laserHousing);
        laserEmitGeo.dispose();

        const laserLensGeo = new THREE.SphereGeometry(rLaser * 0.68, 8, 6);
        const laserLens = makeMesh('pistol_lam_laser_lens', laserLensGeo, matEmissive, false);
        laserLens.position.set(-0.011 * S, 0.002 * S, 0.056 * S);
        lamGroup.add(laserLens);
        laserLensGeo.dispose();

        const paddleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.008 * S, 0.014 * S, 0.024 * S, 0.003 * S, 1, 2.2));
        for (const sx of [-1, 1]) {
            const paddle = makeMesh(`pistol_lam_switch_${sx > 0 ? 'l' : 'r'}`, paddleGeo, matBrass);
            paddle.position.set(sx * 0.023 * S, 0.004 * S, -0.036 * S);
            lamGroup.add(paddle);
        }
        paddleGeo.dispose();
    }

    // ---- 7. Sockets & Analytical Colliders ----
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('muzzle_fx', animGroup, [0, L.barrelY, L.muzzleZ + 0.008 * S], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addSocket('optic_rail', recoilSlidePivot, [0, sh + 0.004 * S, -0.026 * S], [0, 0, 0], { accepts: ['prop_small'] });
    addSocket('underbarrel_slot', animGroup, [0, L.railY - 0.008 * S, L.railZ], [0, 0, 0], { accepts: ['prop_small'] });

    addAutoCollider(gripGroup, { name: 'col_pistol_grip', type: 'box', parentNode: animGroup, layer: 'equipment' });
    addAutoCollider([frameGroup, recoilSlidePivot], { name: 'col_pistol_receiver', type: 'box', parentNode: animGroup, layer: 'equipment' });
    addAutoCollider(suppGroup, { name: 'col_pistol_suppressor', type: 'capsule', axis: 'z', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}