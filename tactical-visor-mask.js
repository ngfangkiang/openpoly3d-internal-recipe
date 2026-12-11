// Asset: tactical_visor_mask | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Archetype: wearable_accessory (face_wear) | Rig: hinge_mechanism | Pivot: attach-point
export const meta = {
    id: 'tactical_visor_mask',
    name: 'Tactical Visor Mask',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'hinge_mechanism',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_face', 'flip_up_visor', 'articulated_mask_jaw', 'foldable_temples'],
    sceneTags: ['face_wear', 'wearable', 'scifi', 'tactical', 'visor', 'mask'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'stealth_onyx', options: ['stealth_onyx', 'arctic_ghost', 'cyber_cobalt'] },
        fitClearance: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.2, step: 0.05 },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        hasDualFilters: { type: 'boolean', group: 'structure', default: true },
        hasSideOptics: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Stealth Recon', values: { colorway: 'stealth_onyx', fitClearance: 1.0, openAmount: 0.0, hasDualFilters: true, hasSideOptics: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Light Striker', values: { colorway: 'stealth_onyx', fitClearance: 0.9, openAmount: 0.0, hasDualFilters: false, hasSideOptics: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Arctic Spec', values: { colorway: 'arctic_ghost', fitClearance: 1.15, openAmount: 0.0, hasDualFilters: true, hasSideOptics: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night HUD Flip-Up', values: { colorway: 'cyber_cobalt', fitClearance: 1.05, openAmount: 0.6, hasDualFilters: true, hasSideOptics: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Scout Open-Jaw', values: { colorway: 'arctic_ghost', fitClearance: 1.0, openAmount: 0.4, hasDualFilters: false, hasSideOptics: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['scifi_trooper_helm', 'cyber_recon_pack', 'tactical_carbine_rifle', 'holo_hud_signifier'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, strictLayout,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal, makeStrutBetween,
        makeRoundedBox, makeLatheProfile, makeLoftSurface, makeTaperedTube, makeRecessedPanel,
        makeCanvasDecal, mountSurfaceDecal,
        inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['stealth_onyx', 'arctic_ghost', 'cyber_cobalt'], 'stealth_onyx');
    const fitClearance = clamp(options.fitClearance, 0.9, 1.2, 1.0);
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const hasDualFilters = options.hasDualFilters !== undefined ? Boolean(options.hasDualFilters) : true;
    const hasSideOptics = options.hasSideOptics !== undefined ? Boolean(options.hasSideOptics) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, fitClearance, openAmount, hasDualFilters, hasSideOptics, nightMode, scale: S });

    const PALETTES = {
        stealth_onyx: { shell: '#3A414A', rubber: '#262B32', metal: '#7E8A98', glass: '#5BC8F5', strap: '#353C45', hud: '#00E5FF' },
        arctic_ghost: { shell: '#DCE4EC', rubber: '#3D444E', metal: '#98A4B2', glass: '#8FD3F4', strap: '#5A6470', hud: '#FF9E2C' },
        cyber_cobalt: { shell: '#263B5E', rubber: '#222831', metal: '#A8B6C6', glass: '#38D9F5', strap: '#2D3A4F', hud: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.stealth_onyx;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, hostRoleTrack: 'scifi_trooper' });
    const clr = evalWearableClearance('face_wear', {
        headH: 0.42,
        fitClearance,
        buildWidth: roleProfile.hostBuildWidth
    });

    const templeHalfW = Math.max(0.195, (clr.templeHalfW || 0.215)) * S;
    const templeLen = Math.max(0.19, (clr.templeLen || 0.22)) * S;
    const bridgeZ = (clr.bridgeZ || 0.018) * S;

    const L = strictLayout({
        S,
        templeHalfW,
        templeLen,
        bridgeZ,
        visorFrontZ: bridgeZ + 0.036 * S,
        visorH: 0.092 * S,
        browHingeY: 0.052 * S,
        browHingeZ: bridgeZ - 0.022 * S,
        templeY: 0.018 * S,
        templeHingeZ: bridgeZ - 0.048 * S,
        jawHingeY: -0.048 * S,
        jawHingeZ: bridgeZ - 0.036 * S,
        jawDepthZ: 0.072 * S,
        jawDropY: 0.105 * S,
        rPin: 0.011 * S,
        rFilter: 0.034 * S,
        rValve: 0.022 * S,
        rOpticLens: 0.015 * S,
        hasDualFilters: hasDualFilters ? 1 : 0,
        hasSideOptics: hasSideOptics ? 1 : 0
    });

    const matShell = makeMat('mat_mask_shell', 'primary_surface', {
        color: pal.shell, roughness: 0.68, metalness: 0.08, microKind: 'carbon_weave', weathering: 'subtle'
    });
    const matRubber = makeMat('mat_rubber_seal', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matMetal = makeMat('mat_tactical_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matGlass = makeMat('mat_visor_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.22,
        transparent: true, opacity: 0.62, depthWrite: false, side: THREE.FrontSide
    });
    const matStrap = makeMat('mat_strap_cloth', 'cloth_accent', {
        color: pal.strap, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matHud = makeMat('mat_hud_emissive', 'emissive_core', {
        color: pal.hud, roughness: 0.14, metalness: 0.10,
        emissive: pal.hud, emissiveIntensity: nightMode ? 1.5 : 0.25,
        dayEmissive: pal.hud, dayEmissiveIntensity: 0.25,
        nightEmissive: pal.hud, nightEmissiveIntensity: 1.5,
        nightUseAccent: true
    });

    const matBrowDecal = makeCanvasDecal('mat_brow_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#141920';
        ctx.fillRect(4, 4, w - 8, h - 8);
        ctx.strokeStyle = pal.hud;
        ctx.lineWidth = 4;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#EAF4FF';
        ctx.font = 'bold 34px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('MK-IV RECON', w * 0.5, h * 0.42, w - 28);
        ctx.fillStyle = pal.hud;
        ctx.font = 'bold 20px monospace';
        ctx.fillText('HUD // LINK', w * 0.5, h * 0.74, w - 28);
    }, {
        width: 256, height: 128, roughness: 0.32, metalness: 0.15,
        dayEmissive: pal.hud, dayEmissiveIntensity: 0.12,
        nightEmissive: pal.hud, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });

    const matValveDecal = makeCanvasDecal('mat_valve_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.44;
        ctx.fillStyle = '#1E242C';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#98A4B2';
        ctx.lineWidth = 10;
        ctx.stroke();
        ctx.strokeStyle = pal.hud;
        ctx.lineWidth = 6;
        for (let i = 0; i < 3; i++) {
            const a = (i * Math.PI * 2) / 3 - Math.PI * 0.5;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * r * 0.25, cy + Math.sin(a) * r * 0.25);
            ctx.lineTo(cx + Math.cos(a) * r * 0.78, cy + Math.sin(a) * r * 0.78);
            ctx.stroke();
        }
        ctx.fillStyle = '#DCE4EC';
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.22, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 256, clipCircle: true, roughness: 0.35, metalness: 0.42,
        dayEmissive: pal.hud, dayEmissiveIntensity: 0.08,
        nightEmissive: pal.hud, nightEmissiveIntensity: 0.65, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.stealth_onyx;
        if (matByName.mat_mask_shell) matByName.mat_mask_shell.color.set(p.shell);
        if (matByName.mat_rubber_seal) matByName.mat_rubber_seal.color.set(p.rubber);
        if (matByName.mat_tactical_metal) matByName.mat_tactical_metal.color.set(p.metal);
        if (matByName.mat_visor_glass) matByName.mat_visor_glass.color.set(p.glass);
        if (matByName.mat_strap_cloth) matByName.mat_strap_cloth.color.set(p.strap);
        if (matByName.mat_hud_emissive) {
            matByName.mat_hud_emissive.color.set(p.hud);
            setDayEmissive(matByName.mat_hud_emissive, p.hud, 0.25);
            setNightEmissive(matByName.mat_hud_emissive, p.hud, 1.5);
        }
        if (matByName.mat_brow_decal) {
            setDayEmissive(matByName.mat_brow_decal, p.hud, 0.12);
            setNightEmissive(matByName.mat_brow_decal, p.hud, 0.85);
        }
        if (matByName.mat_valve_decal) {
            setDayEmissive(matByName.mat_valve_decal, p.hud, 0.08);
            setNightEmissive(matByName.mat_valve_decal, p.hud, 0.65);
        }
    });

    // ---- 1. Static Nose-Bridge Chassis & Cheek Mounts (animGroup) ----
    const browArcPath = [
        [-L.templeHalfW, L.templeY + 0.022 * S, L.templeHingeZ],
        [-L.templeHalfW * 0.72, L.templeY + 0.030 * S, L.bridgeZ + 0.008 * S],
        [0, L.templeY + 0.036 * S, L.bridgeZ + 0.024 * S],
        [L.templeHalfW * 0.72, L.templeY + 0.030 * S, L.bridgeZ + 0.008 * S],
        [L.templeHalfW, L.templeY + 0.022 * S, L.templeHingeZ]
    ];
    const browChassisGeo = makeLoftSurface(browArcPath, [
        { t: 0.0, profile: 'rect', scaleX: 0.026 * S, scaleY: 0.024 * S },
        { t: 0.25, profile: 'rect', scaleX: 0.030 * S, scaleY: 0.026 * S },
        { t: 0.5, profile: 'rect', scaleX: 0.034 * S, scaleY: 0.028 * S },
        { t: 0.75, profile: 'rect', scaleX: 0.030 * S, scaleY: 0.026 * S },
        { t: 1.0, profile: 'rect', scaleX: 0.026 * S, scaleY: 0.024 * S }
    ], { tubularSeg: 20, radialSeg: 8, normalHint: [0, 1, 0] });
    animGroup.add(markNamedPart(makeMesh('mask_brow_chassis', browChassisGeo, matShell)));

    const innerSealPath = [
        [-L.templeHalfW * 0.94, L.templeY + 0.016 * S, L.templeHingeZ + 0.006 * S],
        [-L.templeHalfW * 0.64, L.templeY + 0.024 * S, L.bridgeZ - 0.004 * S],
        [0, L.templeY + 0.026 * S, L.bridgeZ + 0.008 * S],
        [L.templeHalfW * 0.64, L.templeY + 0.024 * S, L.bridgeZ - 0.004 * S],
        [L.templeHalfW * 0.94, L.templeY + 0.016 * S, L.templeHingeZ + 0.006 * S]
    ];
    animGroup.add(makeMesh('brow_rubber_gasket', makeTaperedTube(innerSealPath, [0.012 * S, 0.015 * S, 0.012 * S], 16, 8), matRubber));

    const noseBridgeCore = makeMesh('nose_bridge_saddle', makeRoundedBox(0.044 * S, 0.042 * S, 0.032 * S, 0.010 * S, 2, 2.5), matRubber);
    noseBridgeCore.position.set(0, 0.006 * S, L.bridgeZ + 0.008 * S);
    animGroup.add(noseBridgeCore);

    const hingeBarrelGeo = makeLatheProfile([
        [0, -0.016 * S], [L.rPin, -0.016 * S], [L.rPin * 1.2, -0.011 * S],
        [L.rPin * 1.2, 0.011 * S], [L.rPin, 0.016 * S], [0, 0.016 * S]
    ], 12);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const nosePad = makeMesh(`nose_pad_${side}`, makeRoundedBox(0.014 * S, 0.026 * S, 0.022 * S, 0.005 * S, 2, 2.4), matRubber);
        nosePad.position.set(sgn * 0.018 * S, -0.006 * S, L.bridgeZ - 0.002 * S);
        nosePad.rotation.z = sgn * 0.25;
        animGroup.add(nosePad);

        const cheekYoke = makeStrutBetween(
            `cheek_yoke_${side}`,
            [sgn * L.templeHalfW * 0.94, L.templeY + 0.018 * S, L.templeHingeZ + 0.008 * S],
            [sgn * L.templeHalfW * 0.88, L.jawHingeY, L.jawHingeZ],
            [0.014 * S, 0.013 * S], matMetal, { embed: 0.010 * S }
        );
        animGroup.add(cheekYoke);

        const templeHingeBarrel = makeMesh(`temple_hinge_barrel_${side}`, hingeBarrelGeo, matMetal);
        templeHingeBarrel.position.set(sgn * L.templeHalfW, L.templeY + 0.018 * S, L.templeHingeZ);
        animGroup.add(templeHingeBarrel);

        const jawTrunnion = makeMesh(`jaw_trunnion_${side}`, hingeBarrelGeo, matMetal);
        jawTrunnion.position.set(sgn * L.templeHalfW * 0.88, L.jawHingeY, L.jawHingeZ);
        jawTrunnion.rotation.z = Math.PI * 0.5;
        animGroup.add(jawTrunnion);
    }

    // ---- 2. Flip-Up Tactical Visor Assembly (frame_flip_pivot) ----
    const frameFlipPivot = markNamedPart(mountPivotAtLocal('frame_flip_pivot', animGroup, [0, L.browHingeY, L.browHingeZ], {
        role: 'visor_flip', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-95, 0] }, defaultOpenRatio: openAmount
    }));
    const frameFlipOffset = makeOffsetGroup(frameFlipPivot, 'frame_flip_offset', { rot: [-openAmount * Math.PI * 0.44, 0, 0] });

    const relVisorZ = L.visorFrontZ - L.browHingeZ;
    const relVisorY = 0.012 * S - L.browHingeY;
    const visorArcPath = [
        [-L.templeHalfW * 0.96, relVisorY, L.templeHingeZ - L.browHingeZ + 0.018 * S],
        [-L.templeHalfW * 0.68, relVisorY - 0.004 * S, relVisorZ - 0.012 * S],
        [0, relVisorY - 0.006 * S, relVisorZ + 0.012 * S],
        [L.templeHalfW * 0.68, relVisorY - 0.004 * S, relVisorZ - 0.012 * S],
        [L.templeHalfW * 0.96, relVisorY, L.templeHingeZ - L.browHingeZ + 0.018 * S]
    ];
    const visorLensGeo = makeLoftSurface(visorArcPath, [
        { t: 0.0, profile: 'rect', scaleX: L.visorH * 0.62, scaleY: 0.010 * S },
        { t: 0.25, profile: 'rect', scaleX: L.visorH * 0.95, scaleY: 0.011 * S },
        { t: 0.5, profile: 'rect', scaleX: L.visorH * 0.86, scaleY: 0.012 * S },
        { t: 0.75, profile: 'rect', scaleX: L.visorH * 0.95, scaleY: 0.011 * S },
        { t: 1.0, profile: 'rect', scaleX: L.visorH * 0.62, scaleY: 0.010 * S }
    ], { tubularSeg: 24, radialSeg: 8, normalHint: [0, 1, 0] });
    frameFlipOffset.add(markNamedPart(makeMesh('tactical_visor_lens', visorLensGeo, matGlass, false)));

    const upperCowlPath = visorArcPath.map((pt) => [pt[0] * 1.02, pt[1] + L.visorH * 0.48, pt[2] + 0.005 * S]);
    const upperCowlGeo = makeLoftSurface(upperCowlPath, [
        { t: 0.0, profile: 'd_trim', scaleX: 0.022 * S, scaleY: 0.024 * S },
        { t: 0.25, profile: 'd_trim', scaleX: 0.028 * S, scaleY: 0.030 * S },
        { t: 0.5, profile: 'd_trim', scaleX: 0.034 * S, scaleY: 0.034 * S },
        { t: 0.75, profile: 'd_trim', scaleX: 0.028 * S, scaleY: 0.030 * S },
        { t: 1.0, profile: 'd_trim', scaleX: 0.022 * S, scaleY: 0.024 * S }
    ], { tubularSeg: 20, radialSeg: 8, normalHint: [0, 1, 0] });
    frameFlipOffset.add(markNamedPart(makeMesh('visor_brow_cowl', upperCowlGeo, matShell)));

    const lowerBezelPath = visorArcPath.map((pt, idx) => [
        pt[0] * 1.01,
        pt[1] - L.visorH * (idx === 2 ? 0.42 : 0.47),
        pt[2] + 0.004 * S
    ]);
    frameFlipOffset.add(makeMesh('visor_lower_bezel', makeTaperedTube(lowerBezelPath, [0.009 * S, 0.012 * S, 0.009 * S], 18, 6, { profile: 'd_trim' }), matMetal));

    const browCrestPlate = markNamedPart(makeMesh('visor_brow_crest', makeRoundedBox(0.115 * S, 0.042 * S, 0.034 * S, 0.009 * S, 2, 2.5), matShell));
    browCrestPlate.position.set(0, relVisorY + L.visorH * 0.54, relVisorZ + 0.012 * S);
    frameFlipOffset.add(browCrestPlate);
    mountSurfaceDecal('visor_brow_decal', browCrestPlate, matBrowDecal, [0.088 * S, 0.026 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: frameFlipOffset
    });

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', frameFlipOffset, [0, relVisorY + L.visorH * 0.18, relVisorZ + 0.018 * S], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-45, 45] }
    }));
    const hudSensorHousing = makeMesh('hud_bridge_housing', makeRoundedBox(0.042 * S, 0.028 * S, 0.024 * S, 0.007 * S, 2, 2.4), matMetal);
    const hudCoreEmitter = makeMesh('hud_bridge_core', makeRoundedBox(0.024 * S, 0.010 * S, 0.010 * S, 0.003 * S, 2, 2.3), matHud, false);
    hudCoreEmitter.position.set(0, 0, 0.010 * S);
    corePivot.add(hudSensorHousing, hudCoreEmitter);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const flipArm = makeStrutBetween(
            `visor_hinge_arm_${side}`,
            [sgn * L.templeHalfW * 0.88, 0, 0],
            [sgn * L.templeHalfW * 0.94, relVisorY + L.visorH * 0.42, L.templeHingeZ - L.browHingeZ + 0.024 * S],
            [0.011 * S, 0.012 * S], matMetal, { embed: 0.010 * S }
        );
        frameFlipOffset.add(flipArm);

        const hudPip = makeMesh(`visor_hud_pip_${side}`, makeRoundedBox(0.026 * S, 0.008 * S, 0.010 * S, 0.003 * S, 2, 2.3), matHud, false);
        hudPip.position.set(sgn * L.templeHalfW * 0.62, relVisorY + L.visorH * 0.28, relVisorZ - 0.002 * S);
        hudPip.rotation.y = sgn * 0.38;
        frameFlipOffset.add(hudPip);
    }

    // ---- 3. Articulated Lower Respirator Half-Mask (mask_jaw_pivot) ----
    const maskJawPivot = markNamedPart(mountPivotAtLocal('mask_jaw_pivot', animGroup, [0, L.jawHingeY, L.jawHingeZ], {
        role: 'mask_jaw', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 28] }, defaultOpenRatio: openAmount * 0.5
    }));
    const maskJawOffset = makeOffsetGroup(maskJawPivot, 'mask_jaw_offset', { rot: [openAmount * 0.28, 0, 0] });

    const jawArcPath = [
        [-L.templeHalfW * 0.86, 0, 0],
        [-L.templeHalfW * 0.58, -0.024 * S, L.jawDepthZ * 0.68],
        [0, -0.044 * S, L.jawDepthZ + 0.012 * S],
        [L.templeHalfW * 0.58, -0.024 * S, L.jawDepthZ * 0.68],
        [L.templeHalfW * 0.86, 0, 0]
    ];
    const mandibleGeo = makeLoftSurface(jawArcPath, [
        { t: 0.0, profile: 'rect', scaleX: 0.036 * S, scaleY: 0.022 * S },
        { t: 0.25, profile: 'rect', scaleX: 0.068 * S, scaleY: 0.028 * S },
        { t: 0.5, profile: 'rect', scaleX: 0.088 * S, scaleY: 0.036 * S },
        { t: 0.75, profile: 'rect', scaleX: 0.068 * S, scaleY: 0.028 * S },
        { t: 1.0, profile: 'rect', scaleX: 0.036 * S, scaleY: 0.022 * S }
    ], { tubularSeg: 20, radialSeg: 8, normalHint: [0, 1, 0] });
    maskJawOffset.add(markNamedPart(makeMesh('mask_mandible_shell', mandibleGeo, matShell)));

    const chinTrimPath = jawArcPath.map((pt, idx) => [
        pt[0] * 0.98,
        pt[1] - (idx === 2 ? 0.046 * S : 0.026 * S),
        pt[2] - 0.004 * S
    ]);
    maskJawOffset.add(makeMesh('mask_chin_gasket', makeTaperedTube(chinTrimPath, [0.011 * S, 0.014 * S, 0.011 * S], 16, 8), matRubber));

    const vocoderBay = markNamedPart(makeMesh('mask_vocoder_bay', makeRecessedPanel(0.088 * S, 0.070 * S, 0.034 * S, 0.011 * S, 0.012 * S, 0.006 * S, { upAxis: '+z' }), matMetal));
    vocoderBay.position.set(0, -0.042 * S, L.jawDepthZ + 0.018 * S);
    maskJawOffset.add(vocoderBay);

    for (let i = -1; i <= 1; i++) {
        const slat = makeMesh(`vocoder_slat_${i + 2}`, makeRoundedBox(0.056 * S, 0.007 * S, 0.010 * S, 0.002 * S, 1, 2.2), matRubber);
        slat.position.set(0, -0.042 * S + i * 0.014 * S, L.jawDepthZ + 0.028 * S);
        maskJawOffset.add(slat);
    }

    const valveCapGeo = makeLatheProfile([
        [0, 0], [L.rValve, 0], [L.rValve * 0.94, 0.012 * S], [L.rValve * 0.78, 0.016 * S], [0, 0.016 * S]
    ], 16);
    const valveCap = markNamedPart(makeMesh('mask_exhale_valve', valveCapGeo, matMetal));
    valveCap.position.set(0, -0.042 * S, L.jawDepthZ + 0.028 * S);
    valveCap.rotation.x = Math.PI * 0.5;
    maskJawOffset.add(valveCap);
    mountSurfaceDecal('mask_valve_decal', valveCap, matValveDecal, [L.rValve * 1.45, L.rValve * 1.45], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: maskJawOffset
    });

    const chinLed = makeMesh('mask_status_led', makeRoundedBox(0.036 * S, 0.007 * S, 0.010 * S, 0.002 * S, 2, 2.3), matHud, false);
    chinLed.position.set(0, -0.082 * S, L.jawDepthZ + 0.020 * S);
    maskJawOffset.add(chinLed);

    if (hasDualFilters) {
        const filterCanGeo = makeLatheProfile([
            [0, 0], [L.rFilter * 0.62, 0], [L.rFilter * 0.72, 0.010 * S],
            [L.rFilter * 0.96, 0.016 * S], [L.rFilter, 0.028 * S],
            [L.rFilter * 0.92, 0.034 * S], [L.rFilter, 0.042 * S],
            [L.rFilter * 0.92, 0.052 * S], [L.rFilter * 0.74, 0.056 * S], [0, 0.056 * S]
        ], 16);
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const filterCan = markNamedPart(makeMesh(`respirator_filter_${side}`, filterCanGeo, matShell));
            filterCan.position.set(sgn * 0.088 * S, -0.036 * S, L.jawDepthZ * 0.72);
            filterCan.rotation.set(0.32, sgn * 0.65, 0);
            filterCan.rotation.x += Math.PI * 0.5;
            maskJawOffset.add(filterCan);

            const filterRing = makeMesh(`respirator_collar_${side}`, makeLatheProfile([
                [0, -0.008 * S], [L.rFilter * 0.80, -0.008 * S], [L.rFilter * 0.80, 0.008 * S], [0, 0.008 * S]
            ], 12), matMetal);
            filterRing.position.set(sgn * 0.084 * S, -0.034 * S, L.jawDepthZ * 0.70);
            filterRing.rotation.set(Math.PI * 0.5 + 0.32, sgn * 0.65, 0);
            maskJawOffset.add(filterRing);

            const breatherHose = makeMesh(`respirator_hose_${side}`, makeTaperedTube([
                [sgn * 0.092 * S, -0.036 * S, L.jawDepthZ * 0.64],
                [sgn * L.templeHalfW * 0.74, -0.046 * S, L.jawDepthZ * 0.30],
                [sgn * L.templeHalfW * 0.84, -0.010 * S, 0.004 * S]
            ], [0.011 * S, 0.012 * S, 0.010 * S], 14, 8), matRubber);
            maskJawOffset.add(breatherHose);
        }
    }

    // ---- 4. Foldable Left & Right Temple Arms (temple_l_pivot / temple_r_pivot) ----
    const templePivots = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const tPivot = markNamedPart(mountPivotAtLocal(`temple_${side}_pivot`, animGroup, [sgn * L.templeHalfW, L.templeY + 0.018 * S, L.templeHingeZ], {
            role: 'temple_fold', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            limitsDeg: side === 'l' ? { y: [0, 90] } : { y: [-90, 0] }
        }));
        templePivots[side] = tPivot;

        const armPath = [
            [0, 0, 0],
            [sgn * 0.006 * S, 0.002 * S, -L.templeLen * 0.38],
            [sgn * 0.002 * S, -0.002 * S, -L.templeLen * 0.78],
            [-sgn * 0.014 * S, -0.028 * S, -L.templeLen]
        ];
        const armGeo = makeLoftSurface(armPath, [
            { t: 0.0, profile: 'rect', scaleX: 0.024 * S, scaleY: 0.014 * S },
            { t: 0.35, profile: 'rect', scaleX: 0.022 * S, scaleY: 0.012 * S },
            { t: 0.75, profile: 'rect', scaleX: 0.018 * S, scaleY: 0.011 * S },
            { t: 1.0, profile: 'rect', scaleX: 0.014 * S, scaleY: 0.010 * S }
        ], { tubularSeg: 16, radialSeg: 8, normalHint: [0, 1, 0] });
        tPivot.add(markNamedPart(makeMesh(`temple_arm_${side}`, armGeo, matShell)));

        const earHook = makeMesh(`temple_ear_pad_${side}`, makeTaperedTube([
            [-sgn * 0.012 * S, -0.022 * S, -L.templeLen * 0.94],
            [-sgn * 0.022 * S, -0.042 * S, -L.templeLen * 1.04],
            [-sgn * 0.016 * S, -0.062 * S, -L.templeLen * 0.96]
        ], [0.009 * S, 0.010 * S, 0.007 * S], 10, 6), matRubber);
        tPivot.add(earHook);

        const tensionClip = makeMesh(`temple_strap_clasp_${side}`, makeRoundedBox(0.016 * S, 0.026 * S, 0.028 * S, 0.004 * S, 2, 2.3), matMetal);
        tensionClip.position.set(sgn * 0.004 * S, 0, -L.templeLen * 0.56);
        tPivot.add(tensionClip);

        const strapTab = makeMesh(`temple_strap_tab_${side}`, makeRoundedBox(0.010 * S, 0.020 * S, 0.036 * S, 0.003 * S, 2, 2.2), matStrap);
        strapTab.position.set(-sgn * 0.006 * S, -0.002 * S, -L.templeLen * 0.74);
        tPivot.add(strapTab);

        addCollider({
            name: `col_temple_${side}`, type: 'box', parentNode: tPivot,
            center: [0, -0.010 * S, -L.templeLen * 0.5],
            halfExtents: [0.022 * S, 0.032 * S, L.templeLen * 0.52],
            layer: 'equipment'
        });
    }

    // ---- 5. Asymmetric Left-Temple Rangefinder & Comms Pod (hasSideOptics) ----
    if (hasSideOptics) {
        const podHousing = markNamedPart(makeMesh('side_optics_pod', makeRoundedBox(0.036 * S, 0.042 * S, 0.072 * S, 0.009 * S, 2, 2.5), matShell));
        podHousing.position.set(0.022 * S, 0.004 * S, -L.templeLen * 0.24);
        templePivots.l.add(podHousing);

        const barrelGeo = makeLatheProfile([
            [0, 0], [L.rOpticLens, 0], [L.rOpticLens, 0.026 * S], [L.rOpticLens * 0.85, 0.030 * S], [0, 0.030 * S]
        ], 12);
        const emitterBarrel = makeMesh('side_optics_barrel', barrelGeo, matMetal);
        emitterBarrel.position.set(0.024 * S, 0.006 * S, -L.templeLen * 0.24 + 0.032 * S);
        emitterBarrel.rotation.x = Math.PI * 0.5;
        templePivots.l.add(emitterBarrel);

        const emitterLens = makeMesh('side_optics_lens', makeLatheProfile([
            [0, 0], [L.rOpticLens * 0.70, 0], [L.rOpticLens * 0.62, 0.006 * S], [0, 0.006 * S]
        ], 12), matHud, false);
        emitterLens.position.set(0.024 * S, 0.006 * S, -L.templeLen * 0.24 + 0.060 * S);
        emitterLens.rotation.x = Math.PI * 0.5;
        templePivots.l.add(emitterLens);

        const whipAntenna = makeMesh('side_comms_antenna', makeTaperedTube([
            [0.026 * S, 0.022 * S, -L.templeLen * 0.34],
            [0.030 * S, 0.095 * S, -L.templeLen * 0.42],
            [0.032 * S, 0.165 * S, -L.templeLen * 0.54]
        ], [0.007 * S, 0.004 * S, 0.0025 * S], 12, 6), matMetal);
        templePivots.l.add(whipAntenna);
    }

    // ---- 6. Sockets & Primary Collider ----
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'face_wear' });
    addSocket('optic_rail', frameFlipOffset, [0, relVisorY + L.visorH * 0.72, relVisorZ + 0.008 * S], [0, 0, 0], {
        accepts: ['vfx_status', 'prop_small']
    });

    addCollider({
        name: 'col_mask_front', type: 'box', parentNode: animGroup,
        center: [0, -0.018 * S, L.bridgeZ + 0.012 * S],
        halfExtents: [L.templeHalfW * 1.04, 0.105 * S, 0.072 * S],
        layer: 'equipment'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked',
        rigMetrics: {}
    });
}