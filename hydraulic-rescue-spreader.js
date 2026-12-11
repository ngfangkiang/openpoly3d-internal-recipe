// Asset: hydraulic_rescue_spreader | Pack: emergency_rescue | OpenPoly3D V1.0 Recipe
// Description: Industrial-grade hydraulic rescue spreader (Jaws of Life) built with dual articulating spreader arms.
export const meta = {
    id: 'hydraulic_rescue_spreader',
    name: 'Hydraulic Rescue Spreader',
    pack: 'emergency_rescue',
    archetype: 'handheld_weapon', // Maps to handheld tools/weapon archetype for correct player socket grip mechanics
    subArchetype: '16C_precision_machinery',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'tool', 'two_handed_optional'],
    sceneTags: ['rescue', 'tool', 'spreader', 'jaws_of_life', 'emergency', 'machinery', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 32, azimuthDeg: 38, elevationDeg: 20, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'fire_hazard', options: ['fire_hazard', 'tactical_navy', 'paramedic_green'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        armSpread: { type: 'number', group: 'proportion', default: 0.45, min: 0.15, max: 0.85, step: 0.10 },
        casingWidth: { type: 'number', group: 'proportion', default: 0.28, min: 0.22, max: 0.34, step: 0.03 },
        hasPressureGuages: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Active Fire Rescue Spreader', values: { colorway: 'fire_hazard', accentColor: '', armSpread: 0.45, casingWidth: 0.28, hasPressureGuages: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Light Rescue Unit', values: { colorway: 'tactical_navy', accentColor: '', armSpread: 0.15, casingWidth: 0.22, hasPressureGuages: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Heavy Extraction Spreader', values: { colorway: 'fire_hazard', accentColor: '', armSpread: 0.85, casingWidth: 0.34, hasPressureGuages: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Dark Zone Extraction Glow', values: { colorway: 'paramedic_green', accentColor: '#00E5FF', armSpread: 0.50, casingWidth: 0.28, hasPressureGuages: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Wide-Spread Breaching Tool', values: { colorway: 'tactical_navy', accentColor: '#FF9E2C', armSpread: 0.80, casingWidth: 0.30, hasPressureGuages: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['golden_patrol_cruiser', 'golden_steam_turbine_gear', 'golden_spider_mech', 'stylized_treasure_chest'],
    trademarkNotice: 'OpenPoly3D Rescue System Spec'
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['fire_hazard', 'tactical_navy', 'paramedic_green'], 'fire_hazard');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const armSpread = clamp(options.armSpread, 0.15, 0.85, 0.45);
    const casingWidth = clamp(options.casingWidth, 0.22, 0.34, 0.28);
    const hasPressureGuages = options.hasPressureGuages !== undefined ? Boolean(options.hasPressureGuages) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, armSpread, casingWidth, hasPressureGuages, nightMode, scale: S });

    const PALETTES = {
        fire_hazard: { primary: '#C93B4B', metal: '#B8C4D0', base: '#3A414A', trim: '#D4A24C', glow: '#FF3B6B' },
        tactical_navy: { primary: '#2F6FD6', metal: '#3A414A', base: '#2E333B', trim: '#7A828E', glow: '#00E5FF' },
        paramedic_green: { primary: '#3B8C5A', metal: '#DCE4EC', base: '#242A2E', trim: '#E2C285', glow: '#56A846' }
    };
    const pal = PALETTES[colorway] || PALETTES.fire_hazard;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S, casingW: casingWidth * S, casingH: 0.36 * S, casingD: 0.22 * S,
        pistonTravel: armSpread * 0.14 * S,
        armLen: 0.35 * S,
        gripLen: 0.24 * S, gripR: 0.024 * S,
        collarH: 0.05 * S
    });

    const matPrimary = makeMat('mat_spreader_body', 'primary_surface', { color: pal.primary, roughness: 0.38, metalness: 0.12, microKind: 'panel_lines' });
    const matMetal = makeMat('mat_spreader_mach', 'metal_hardware', { color: pal.metal, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92 });
    const matBase = makeMat('mat_spreader_base', 'stone_mineral', { color: pal.base, roughness: 0.68, metalness: 0.08 });
    const matTrim = makeMat('mat_spreader_trim', 'secondary_trim', { color: pal.trim, roughness: 0.30, metalness: 0.52 });
    const matGlow = makeMat('mat_spreader_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35, nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.fire_hazard;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_spreader_body) matByName.mat_spreader_body.color.set(p.primary);
        if (matByName.mat_spreader_mach) matByName.mat_spreader_mach.color.set(p.metal);
        if (matByName.mat_spreader_base) matByName.mat_spreader_base.color.set(p.base);
        if (matByName.mat_spreader_trim) matByName.mat_spreader_trim.color.set(p.trim);
        if (matByName.mat_spreader_beacon) {
            matByName.mat_spreader_beacon.color.set(g);
            setDayEmissive(matByName.mat_spreader_beacon, g, 0.35);
            setNightEmissive(matByName.mat_spreader_beacon, g, 1.45);
        }
    });

    // 1. Spreader Casing (Primary Body)
    const bodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.casingW, L.casingH, L.casingD, 0.04 * S, 2, 2.5));
    const mainBody = markNamedPart(makeMesh('spreader_casing', bodyGeo, matPrimary));
    mainBody.position.set(0, L.gripLen * 0.5 + L.casingH * 0.5 + L.collarH, 0);
    animGroup.add(mainBody);
    bodyGeo.dispose();

    // 2. Handle Bar (Rigid structure frame around the tool body)
    const handleSlab = bakeConvexEdgeHighlight(makeRoundedBox(L.casingW + 0.08 * S, 0.03 * S, L.casingD + 0.08 * S, 0.015 * S, 1, 2.6));
    const grabFrame = makeMesh('spreader_grab_frame', handleSlab, matBase);
    grabFrame.position.set(0, L.gripLen * 0.5 + L.casingH * 0.5 + L.collarH + 0.02 * S, 0);
    animGroup.add(grabFrame);
    handleSlab.dispose();

    // 3. Central Hydraulic Piston Block
    const cylinderGeo = makeLatheProfile([[0, 0], [0.065 * S, 0], [0.065 * S, 0.22 * S], [0, 0.22 * S]], 12);
    cylinderGeo.rotateX(Math.PI * 0.5);
    const cylinder = makeMesh('spreader_hydraulic_cylinder', cylinderGeo, matMetal);
    cylinder.position.set(0, L.gripLen * 0.5 + L.casingH * 0.5 + L.collarH, -0.01 * S);
    animGroup.add(cylinder);
    cylinderGeo.dispose();

    // 4. Pressure Dials & Decals (Gauges)
    if (hasPressureGuages) {
        const gaugeMat = makeCanvasDecal('mat_spreader_gauge', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#1e222a';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = '#dce4ec';
            ctx2d.lineWidth = 12;
            ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2); ctx2d.stroke();
            ctx2d.fillStyle = '#ff8a80';
            ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.10, 0, Math.PI * 2); ctx2d.fill();
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 14;
            ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.80, h * 0.32); ctx2d.stroke();
        }, { width: 128, height: 128, dayEmissive: glowHex, dayEmissiveIntensity: 0.20, nightEmissive: glowHex, nightEmissiveIntensity: 1.10 });

        const bezelGeo = new THREE.TorusGeometry(0.042 * S, 0.008 * S, 8, 16);
        for (const sgn of [-1, 1]) {
            const bezel = makeMesh(`spreader_bezel_${sgn > 0 ? 'l' : 'r'}`, bezelGeo, matTrim);
            bezel.position.set(sgn * 0.07 * S, L.gripLen * 0.5 + L.casingH * 0.65 + L.collarH, L.casingD * 0.5);
            animGroup.add(bezel);
            mountSurfaceDecal(`spreader_dial_${sgn > 0 ? 'l' : 'r'}`, mainBody, gaugeMat, [0.065 * S, 0.065 * S], {
                face: '+z', offsetUV: [sgn * 0.07 * S, 0.15 * S], surfaceOffset: 0.0055 * S, parent: animGroup
            });
        }
        bezelGeo.dispose();
    }

    // 5. LED Status Lights for low-light rescue operations
    const ledBaseGeo = makeRoundedBox(0.06 * S, 0.02 * S, 0.02 * S, 0.006 * S, 1, 2.5);
    const ledBase = makeMesh('spreader_led_base', ledBaseGeo, matBase);
    ledBase.position.set(0, L.gripLen * 0.5 + L.casingH * 0.85 + L.collarH, L.casingD * 0.5);
    const ledGlow = makeMesh('spreader_led_glow', new THREE.SphereGeometry(0.012 * S, 8, 6), matGlow, false);
    ledGlow.position.set(0, L.gripLen * 0.5 + L.casingH * 0.85 + L.collarH, L.casingD * 0.5 + 0.012 * S);
    animGroup.add(ledBase, ledGlow);
    ledBaseGeo.dispose();

    // 6. Left and Right Spreader Arms (Articulated Pivots)
    const armGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0, 0], [0.03 * S, 0.06 * S], [0.06 * S, 0.16 * S], [0.045 * S, 0.32 * S],
        [-0.01 * S, L.armLen], [-0.04 * S, 0.22 * S], [-0.035 * S, 0.08 * S]
    ], 0.05 * S, 0.012 * S, { axis: 'z', bevelSegments: 1 }));

    // Joint Limits based on armSpread options
    const spreadAngleRad = (armSpread * 45) * (Math.PI / 180);

    const armLPivot = markNamedPart(makeBonePivot('spreader_arm_l_pivot', animGroup, [0.06 * S, L.gripLen * 0.5 + L.casingH + L.collarH - 0.04 * S, 0], {
        role: 'jaw_pivot', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'], limitsDeg: { z: [0, 48] }
    }));
    armLPivot.rotation.z = spreadAngleRad;
    const armLMesh = makeMesh('spreader_arm_l', armGeo, matMetal);
    armLPivot.add(armLMesh);

    const armRPivot = markNamedPart(makeBonePivot('spreader_arm_r_pivot', animGroup, [-0.06 * S, L.gripLen * 0.5 + L.casingH + L.collarH - 0.04 * S, 0], {
        role: 'jaw_pivot', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-48, 0] }
    }));
    armRPivot.rotation.z = -spreadAngleRad;
    const armRMesh = makeMesh('spreader_arm_r', armGeo, matMetal);
    armRMesh.scale.x = -1; // Mirror horizontally
    armRPivot.add(armRMesh);
    armGeo.dispose();

    // 7. Base Core Interface & Heavy Grip Assembly
    const baseCollar = makeMesh('spreader_collar', makeLatheProfile([[0.055 * S, 0], [0.062 * S, 0.02 * S], [0.062 * S, L.collarH], [0.042 * S, L.collarH]], 10), matBase);
    baseCollar.position.set(0, L.gripLen * 0.5, 0);
    animGroup.add(baseCollar);

    const gripTubeGeo = makeLatheProfile([[0, 0], [0.032 * S, 0], [0.032 * S, L.gripLen], [0, L.gripLen]], 12);
    const mainGrip = makeMesh('spreader_main_grip', gripTubeGeo, matBase);
    mainGrip.position.set(0, -L.gripLen * 0.5, 0);
    animGroup.add(mainGrip);
    gripTubeGeo.dispose();

    // Heavy Pommel Guard Base Block
    const pommelGuardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.12 * S, 0.04 * S, 0.12 * S, 0.012 * S, 1, 2.5));
    const pommelGuard = makeMesh('spreader_pommel_guard', pommelGuardGeo, matTrim);
    pommelGuard.position.set(0, -L.gripLen * 0.5 - 0.01 * S, 0);
    animGroup.add(pommelGuard);
    pommelGuardGeo.dispose();

    // Sockets & Anchor Points
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'tool' });
    addSocket('grip_offhand', animGroup, [0, L.gripLen * 0.45, 0], [0, 0, 0], { provides: 'tool' });
    addSocket('hydraulic_inlet', animGroup, [0, -L.gripLen * 0.5 - 0.02 * S, 0], [Math.PI, 0, 0], { accepts: ['pipe_port'] });

    addAutoCollider(animGroup, { name: 'col_spreader_main', type: 'box', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}