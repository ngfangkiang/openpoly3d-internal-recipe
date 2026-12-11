// Asset: crit_lens_glasses | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Archetype: wearable_accessory (face_wear) | Rig: hinge_mechanism
// Features: Host-envelope clearance, foldable temples, asymmetric flip-up crit loupe, HUD reticle decals

export const meta = {
    id: 'crit_lens_glasses',
    name: 'Crit Lens Glasses',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'hinge_mechanism',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_face', 'foldable_temples', 'crit_optic_hud'],
    sceneTags: ['glasses', 'eyewear', 'crit_lens', 'wearable', 'roguelike', 'optic', 'face_wear'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crimson_crit', options: ['crimson_crit', 'cobalt_target', 'amber_alchemist'] },
        fitClearance: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.2, step: 0.05 },
        lensSize: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        foldAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        hasSideScope: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Crimson Crit Hero', values: { colorway: 'crimson_crit', fitClearance: 1.0, lensSize: 1.0, foldAmount: 0.0, hasSideScope: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Folded Pocket', values: { colorway: 'crimson_crit', fitClearance: 0.95, lensSize: 0.85, foldAmount: 0.8, hasSideScope: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Alchemist Oversized', values: { colorway: 'amber_alchemist', fitClearance: 1.15, lensSize: 1.2, foldAmount: 0.0, hasSideScope: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night HUD Target', values: { colorway: 'cobalt_target', fitClearance: 1.05, lensSize: 1.05, foldAmount: 0.0, hasSideScope: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Sleek Street Specs', values: { colorway: 'cobalt_target', fitClearance: 1.0, lensSize: 1.1, foldAmount: 0.4, hasSideScope: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['tactical_nvg_visor', 'alchemist_goggles', 'cyber_monocle_hud', 'scout_ranger_hood'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, strictLayout,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal,
        inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crimson_crit', 'cobalt_target', 'amber_alchemist'], 'crimson_crit');
    const fitClearance = clamp(options.fitClearance, 0.9, 1.2, 1.0);
    const lensSize = clamp(options.lensSize, 0.85, 1.2, 1.0);
    const foldAmount = clamp(options.foldAmount, 0.0, 1.0, 0.0);
    const hasSideScope = options.hasSideScope !== undefined ? Boolean(options.hasSideScope) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, fitClearance, lensSize, foldAmount, hasSideScope, nightMode, scale: S });

    const PALETTES = {
        crimson_crit: { frame: '#2E333B', metal: '#D4A24C', grip: '#4A2B30', lens: '#E63950', emissive: '#FF3B6B' },
        cobalt_target: { frame: '#3A414A', metal: '#B8C4D0', grip: '#25354A', lens: '#2F88E8', emissive: '#00E5FF' },
        amber_alchemist: { frame: '#5A3A22', metal: '#D4A24C', grip: '#3C2819', lens: '#F29F3D', emissive: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.crimson_crit;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('face_wear', { fitClearance, buildWidth: roleProfile.hostBuildWidth });

    const templeHalfW = (clr.templeHalfW || 0.155) * S;
    const templeLen = (clr.templeLen || 0.195) * S;
    const bridgeZ = (clr.bridgeZ || 0.018) * S;
    const rLens = Math.min(0.044 * S * lensSize, templeHalfW * 0.36);
    const rOuterRim = rLens + 0.013 * S;
    const rInnerTrim = rLens + 0.007 * S;
    const eyeHalfW = Math.max(rOuterRim + 0.014 * S, templeHalfW * 0.46);

    const L = strictLayout({
        S,
        bridgeZ,
        templeHalfW,
        templeLen,
        rLens,
        rOuterRim,
        rInnerTrim,
        eyeHalfW,
        frameDepth: 0.018 * S,
        hingeY: 0.008 * S,
        hingeZ: bridgeZ - 0.016 * S,
        foldRad: foldAmount * Math.PI * 0.44,
        rLoupe: rLens * 0.56
    });

    const matFrame = makeMat('mat_frame_body', 'primary_surface', {
        color: pal.frame, roughness: 0.44, metalness: 0.08
    });
    const matMetal = makeMat('mat_frame_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matGrip = makeMat('mat_ear_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.84, metalness: 0.02, microKind: 'rubber'
    });
    const matLens = makeMat('mat_lens_glass', 'glass_clear', {
        color: pal.lens, roughness: 0.10, metalness: 0.18,
        transparent: true, opacity: 0.68, depthWrite: false,
        dayEmissive: pal.emissive, dayEmissiveIntensity: 0.08,
        nightEmissive: pal.emissive, nightEmissiveIntensity: 0.32, nightUseAccent: true
    });
    const matEmissive = makeMat('mat_crit_emissive', 'emissive_core', {
        color: pal.emissive, roughness: 0.14, metalness: 0.12,
        emissive: pal.emissive, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: pal.emissive, dayEmissiveIntensity: 0.28,
        nightEmissive: pal.emissive, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matReticle = makeCanvasDecal('mat_reticle_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.38;
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#FFFFFF';
        ctx.lineWidth = Math.max(3, w * 0.018);
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.stroke();

        ctx.lineWidth = Math.max(2, w * 0.012);
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.56, 0, Math.PI * 2);
        ctx.stroke();

        for (let i = 0; i < 4; i++) {
            const ang = (i * Math.PI) / 2;
            const c = Math.cos(ang);
            const s = Math.sin(ang);
            ctx.beginPath();
            ctx.moveTo(cx + c * r * 0.22, cy + s * r * 0.22);
            ctx.lineTo(cx + c * r * 1.15, cy + s * r * 1.15);
            ctx.stroke();
        }

        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.032, 0, Math.PI * 2);
        ctx.fill();

        ctx.font = `bold ${Math.round(w * 0.09)}px monospace`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('CRIT x2', cx, cy + r * 0.78, w * 0.55);
    }, {
        size: 256,
        tint: pal.emissive,
        clipCircle: true,
        roughness: 0.18,
        metalness: 0.05,
        dayEmissive: pal.emissive,
        dayEmissiveIntensity: 0.22,
        nightEmissive: pal.emissive,
        nightEmissiveIntensity: 1.25,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crimson_crit;
        if (matByName.mat_frame_body) matByName.mat_frame_body.color.set(p.frame);
        if (matByName.mat_frame_metal) matByName.mat_frame_metal.color.set(p.metal);
        if (matByName.mat_ear_grip) matByName.mat_ear_grip.color.set(p.grip);
        if (matByName.mat_lens_glass) {
            matByName.mat_lens_glass.color.set(p.lens);
            setDayEmissive(matByName.mat_lens_glass, p.emissive, 0.08);
            setNightEmissive(matByName.mat_lens_glass, p.emissive, 0.32);
        }
        if (matByName.mat_crit_emissive) {
            matByName.mat_crit_emissive.color.set(p.emissive);
            setDayEmissive(matByName.mat_crit_emissive, p.emissive, 0.28);
            setNightEmissive(matByName.mat_crit_emissive, p.emissive, 1.45);
        }
        if (matByName.mat_reticle_decal) {
            matByName.mat_reticle_decal.color.set(p.emissive);
            setDayEmissive(matByName.mat_reticle_decal, p.emissive, 0.22);
            setNightEmissive(matByName.mat_reticle_decal, p.emissive, 1.25);
        }
    });

    const makeRingPoints = (rad, segs, cw) => {
        const pts = [];
        for (let i = 0; i < segs; i++) {
            const a = (i / segs) * Math.PI * 2 * (cw ? -1 : 1);
            pts.push([Math.cos(a) * rad, Math.sin(a) * rad]);
        }
        return pts;
    };

    const outerRimGeo = makeBeveledExtrude(
        makeRingPoints(L.rOuterRim, 24, false),
        L.frameDepth,
        0.003 * S,
        { axis: 'z', holes: [makeRingPoints(L.rLens - 0.0015 * S, 24, true)], bevelSegments: 2, smoothBevel: true }
    );
    const innerTrimGeo = makeBeveledExtrude(
        makeRingPoints(L.rInnerTrim, 24, false),
        0.007 * S,
        0.0015 * S,
        { axis: 'z', holes: [makeRingPoints(L.rLens - 0.001 * S, 24, true)], bevelSegments: 2, smoothBevel: true }
    );
    const lensGeo = makeLatheProfile([
        [0, -0.0025 * S],
        [L.rLens * 0.65, -0.0020 * S],
        [L.rLens + 0.0015 * S, -0.0012 * S],
        [L.rLens + 0.0015 * S, 0.0018 * S],
        [L.rLens * 0.65, 0.0042 * S],
        [0, 0.0052 * S]
    ], 24);
    const rivetGeo = makeLatheProfile([
        [0, 0],
        [0.0045 * S, 0],
        [0.0045 * S, 0.0025 * S],
        [0.0030 * S, 0.0042 * S],
        [0, 0.0045 * S]
    ], 10);

    const bridgeSpan = Math.max(0.012 * S, L.eyeHalfW - L.rOuterRim + 0.010 * S);
    const bridgeArch = markNamedPart(makeMesh('bridge_main_arch', makeTaperedTube([
        [-bridgeSpan, 0.002 * S, L.bridgeZ],
        [-bridgeSpan * 0.45, 0.014 * S, L.bridgeZ + 0.004 * S],
        [0, 0.017 * S, L.bridgeZ + 0.005 * S],
        [bridgeSpan * 0.45, 0.014 * S, L.bridgeZ + 0.004 * S],
        [bridgeSpan, 0.002 * S, L.bridgeZ]
    ], [0.0058 * S, 0.0065 * S, 0.0070 * S, 0.0065 * S, 0.0058 * S], 14, 8), matMetal));
    animGroup.add(bridgeArch);

    const browBar = markNamedPart(makeMesh('bridge_top_browbar', makeTaperedTube([
        [-L.eyeHalfW * 0.92, L.rOuterRim * 0.88, L.bridgeZ + 0.002 * S],
        [-L.eyeHalfW * 0.35, L.rOuterRim * 0.94, L.bridgeZ + 0.005 * S],
        [0, L.rOuterRim * 0.95, L.bridgeZ + 0.006 * S],
        [L.eyeHalfW * 0.35, L.rOuterRim * 0.94, L.bridgeZ + 0.005 * S],
        [L.eyeHalfW * 0.92, L.rOuterRim * 0.88, L.bridgeZ + 0.002 * S]
    ], [0.0042 * S, 0.0048 * S, 0.0052 * S, 0.0048 * S, 0.0042 * S], 16, 8), matMetal));
    animGroup.add(browBar);

    const bridgeBadge = makeMesh('bridge_center_badge', makeRoundedBox(0.016 * S, 0.015 * S, 0.011 * S, 0.003 * S, 2, 2.4), matFrame);
    bridgeBadge.position.set(0, 0.016 * S, L.bridgeZ + 0.006 * S);
    const bridgeGem = makeMesh('bridge_center_pip', makeRoundedBox(0.007 * S, 0.007 * S, 0.005 * S, 0.0018 * S, 2, 2.3), matEmissive, false);
    bridgeGem.position.set(0, 0.016 * S, L.bridgeZ + 0.011 * S);
    animGroup.add(bridgeBadge, bridgeGem);

    const hingeBarrelGeo = makeLatheProfile([
        [0, -0.011 * S],
        [0.0075 * S, -0.011 * S],
        [0.0075 * S, 0.011 * S],
        [0, 0.011 * S]
    ], 12);
    const dialGeo = makeLatheProfile([
        [0, -0.004 * S],
        [0.010 * S, -0.004 * S],
        [0.0115 * S, -0.001 * S],
        [0.0115 * S, 0.001 * S],
        [0.010 * S, 0.004 * S],
        [0, 0.004 * S]
    ], 14);
    const tipCapGeo = makeLatheProfile([
        [0, 0],
        [0.0065 * S, 0],
        [0.0058 * S, 0.012 * S],
        [0, 0.014 * S]
    ], 10);

    for (const [side, sgn] of [['l', 1], ['r', -1]]) {
        const cx = sgn * L.eyeHalfW;

        const rimOuter = markNamedPart(makeMesh(`lens_rim_outer_${side}`, outerRimGeo, matFrame));
        rimOuter.position.set(cx, 0, L.bridgeZ);
        animGroup.add(rimOuter);

        const rimInner = makeMesh(`lens_rim_inner_${side}`, innerTrimGeo, matMetal);
        rimInner.position.set(cx, 0, L.bridgeZ + 0.008 * S);
        animGroup.add(rimInner);

        const lensMesh = markNamedPart(makeMesh(`lens_glass_${side}`, lensGeo, matLens, false));
        lensMesh.rotation.x = Math.PI * 0.5;
        lensMesh.position.set(cx, 0, L.bridgeZ + 0.001 * S);
        animGroup.add(lensMesh);

        const reticleSize = L.rLens * 1.56;
        mountSurfaceDecal(`lens_reticle_${side}`, lensMesh, matReticle, [reticleSize, reticleSize], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
        });

        const rivetTop = makeMesh(`rim_rivet_top_${side}`, rivetGeo, matMetal);
        rivetTop.rotation.x = Math.PI * 0.5;
        rivetTop.position.set(cx + sgn * L.rOuterRim * 0.78, L.rOuterRim * 0.42, L.bridgeZ + L.frameDepth * 0.5);
        const rivetBot = makeMesh(`rim_rivet_bot_${side}`, rivetGeo, matMetal);
        rivetBot.rotation.x = Math.PI * 0.5;
        rivetBot.position.set(cx + sgn * L.rOuterRim * 0.78, -L.rOuterRim * 0.42, L.bridgeZ + L.frameDepth * 0.5);
        animGroup.add(rivetTop, rivetBot);

        const noseArm = makeMesh(`nose_pad_arm_${side}`, makeTaperedTube([
            [cx - sgn * (L.rOuterRim - 0.006 * S), -0.006 * S, L.bridgeZ - 0.004 * S],
            [sgn * 0.017 * S, -0.012 * S, L.bridgeZ - 0.016 * S],
            [sgn * 0.015 * S, -0.018 * S, L.bridgeZ - 0.022 * S]
        ], [0.0028 * S, 0.0024 * S, 0.0022 * S], 8, 6), matMetal);
        const nosePad = makeMesh(`nose_pad_cushion_${side}`, makeRoundedBox(0.007 * S, 0.018 * S, 0.012 * S, 0.003 * S, 2, 2.5), matGrip);
        nosePad.position.set(sgn * 0.015 * S, -0.019 * S, L.bridgeZ - 0.024 * S);
        nosePad.rotation.y = sgn * 0.35;
        animGroup.add(noseArm, nosePad);

        const outerEdgeX = cx + sgn * (L.rOuterRim - 0.008 * S);
        const endpieceW = Math.max(0.016 * S, Math.abs(sgn * L.templeHalfW - outerEdgeX) + 0.010 * S);
        const endpiece = makeMesh(`temple_endpiece_${side}`, makeRoundedBox(endpieceW, 0.020 * S, 0.022 * S, 0.004 * S, 2, 2.4), matFrame);
        endpiece.position.set((outerEdgeX + sgn * L.templeHalfW) * 0.5, L.hingeY, L.bridgeZ - 0.004 * S);
        animGroup.add(endpiece);

        const hingeBarrel = makeMesh(`hinge_barrel_${side}`, hingeBarrelGeo, matMetal);
        hingeBarrel.position.set(sgn * L.templeHalfW, L.hingeY, L.hingeZ);
        animGroup.add(hingeBarrel);

        const templePivot = markNamedPart(mountPivotAtLocal(
            `temple_${side}_pivot`,
            animGroup,
            [sgn * L.templeHalfW, L.hingeY, L.hingeZ],
            {
                role: `temple_fold_${side}`,
                kind: 'rigid_pivot',
                order: 'XYZ',
                axes: ['y'],
                limitsDeg: { y: side === 'l' ? [0, 90] : [-90, 0] }
            }
        ));
        const templeOffset = makeOffsetGroup(templePivot, `temple_${side}_offset`, {
            rot: [0, sgn * L.foldRad, 0],
            pos: [0, 0, 0]
        });

        const armStraightLen = L.templeLen * 0.68;
        const armFront = makeMesh(`temple_arm_front_${side}`, makeTaperedTube([
            [0, 0, 0.004 * S],
            [sgn * 0.004 * S, 0.002 * S, -armStraightLen * 0.45],
            [sgn * 0.002 * S, 0.003 * S, -armStraightLen]
        ], [0.0075 * S, 0.0068 * S, 0.0055 * S], 12, 8, { profile: 'rect', aspect: 1.5, normalHint: [0, 1, 0] }), matFrame);
        templeOffset.add(armFront);

        const dial = makeMesh(`temple_dial_${side}`, dialGeo, matMetal);
        dial.rotation.z = Math.PI * 0.5;
        dial.position.set(sgn * 0.007 * S, 0.002 * S, -armStraightLen * 0.28);
        templeOffset.add(dial);

        const statusPip = makeMesh(`temple_status_pip_${side}`, makeRoundedBox(0.004 * S, 0.005 * S, 0.016 * S, 0.0015 * S, 2, 2.2), matEmissive, false);
        statusPip.position.set(sgn * 0.0065 * S, 0.002 * S, -armStraightLen * 0.62);
        templeOffset.add(statusPip);

        const earHook = makeMesh(`temple_ear_hook_${side}`, makeTaperedTube([
            [sgn * 0.002 * S, 0.003 * S, -armStraightLen + 0.008 * S],
            [sgn * 0.001 * S, 0.001 * S, -L.templeLen * 0.84],
            [-sgn * 0.002 * S, -0.014 * S, -L.templeLen * 0.96],
            [-sgn * 0.004 * S, -0.038 * S, -L.templeLen * 1.00]
        ], [0.0066 * S, 0.0068 * S, 0.0064 * S, 0.0055 * S], 14, 8), matGrip);
        templeOffset.add(earHook);

        const tipCap = makeMesh(`temple_tip_cap_${side}`, tipCapGeo, matMetal);
        tipCap.rotation.x = Math.PI * 0.88;
        tipCap.position.set(-sgn * 0.004 * S, -0.036 * S, -L.templeLen * 1.00);
        templeOffset.add(tipCap);

        addCollider({
            name: `col_temple_${side}`,
            type: 'box',
            parentNode: templeOffset,
            center: [0, -0.006 * S, -L.templeLen * 0.5],
            halfExtents: [0.014 * S, 0.022 * S, L.templeLen * 0.52],
            layer: 'equipment'
        });
    }

    if (hasSideScope) {
        const mountX = L.eyeHalfW + L.rOuterRim * 0.76;
        const mountY = L.rOuterRim * 0.68;
        const mountZ = L.bridgeZ + 0.008 * S;

        const scopeBracket = markNamedPart(makeMesh('scope_mount_bracket', makeRoundedBox(0.018 * S, 0.018 * S, 0.020 * S, 0.004 * S, 2, 2.4), matMetal));
        scopeBracket.position.set(mountX, mountY, mountZ);
        animGroup.add(scopeBracket);

        const loupePivot = markNamedPart(mountPivotAtLocal('loupe_flip_pivot', animGroup, [mountX, mountY, mountZ + 0.008 * S], {
            role: 'optic_flip',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['x'],
            limitsDeg: { x: [-95, 0] }
        }));
        const loupeOffset = makeOffsetGroup(loupePivot, 'loupe_flip_offset', {
            rot: [-foldAmount * 1.15, 0, 0],
            pos: [0, 0, 0]
        });

        const loupeCenterLocal = [-L.rOuterRim * 0.76, -mountY, 0.016 * S];
        const loupeArm = makeStrutBetween('loupe_swing_arm', [0, 0, 0], [loupeCenterLocal[0] + L.rLoupe * 0.75, loupeCenterLocal[1] + L.rLoupe * 0.65, loupeCenterLocal[2]], [0.0045 * S, 0.0040 * S], matMetal, { embed: 0.006 * S, parent: loupeOffset });

        const loupeBezelGeo = makeBeveledExtrude(
            makeRingPoints(L.rLoupe + 0.007 * S, 20, false),
            0.014 * S,
            0.002 * S,
            { axis: 'z', holes: [makeRingPoints(L.rLoupe - 0.001 * S, 20, true)], bevelSegments: 2, smoothBevel: true }
        );
        const loupeBezel = markNamedPart(makeMesh('loupe_bezel', loupeBezelGeo, matMetal));
        loupeBezel.position.set(loupeCenterLocal[0], loupeCenterLocal[1], loupeCenterLocal[2]);
        loupeOffset.add(loupeBezel);

        const loupeLensGeo = makeLatheProfile([
            [0, -0.002 * S],
            [L.rLoupe + 0.001 * S, -0.001 * S],
            [L.rLoupe + 0.001 * S, 0.002 * S],
            [L.rLoupe * 0.55, 0.0055 * S],
            [0, 0.0065 * S]
        ], 20);
        const loupeLens = makeMesh('loupe_lens', loupeLensGeo, matLens, false);
        loupeLens.rotation.x = Math.PI * 0.5;
        loupeLens.position.set(loupeCenterLocal[0], loupeCenterLocal[1], loupeCenterLocal[2] + 0.002 * S);
        loupeOffset.add(loupeLens);

        const emitterGeo = makeLatheProfile([
            [0, -0.012 * S],
            [0.007 * S, -0.012 * S],
            [0.0075 * S, 0.010 * S],
            [0.0055 * S, 0.014 * S],
            [0, 0.014 * S]
        ], 12);
        const emitterPod = makeMesh('loupe_emitter_pod', emitterGeo, matFrame);
        emitterPod.rotation.x = Math.PI * 0.5;
        emitterPod.position.set(loupeCenterLocal[0] + L.rLoupe + 0.009 * S, loupeCenterLocal[1] + 0.006 * S, loupeCenterLocal[2]);
        loupeOffset.add(emitterPod);

        const emitterCoreGeo = makeLatheProfile([
            [0, 0],
            [0.0042 * S, 0],
            [0.0038 * S, 0.003 * S],
            [0, 0.0035 * S]
        ], 10);
        const emitterCore = makeMesh('loupe_emitter_core', emitterCoreGeo, matEmissive, false);
        emitterCore.rotation.x = Math.PI * 0.5;
        emitterCore.position.set(loupeCenterLocal[0] + L.rLoupe + 0.009 * S, loupeCenterLocal[1] + 0.006 * S, loupeCenterLocal[2] + 0.013 * S);
        loupeOffset.add(emitterCore);

        addSocket('optic_fx', loupeOffset, [loupeCenterLocal[0] + L.rLoupe + 0.009 * S, loupeCenterLocal[1] + 0.006 * S, loupeCenterLocal[2] + 0.018 * S], [0, 0, 0], { accepts: ['vfx_status'] });
        void loupeArm;
    }

    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'face_wear' });
    addCollider({
        name: 'col_glasses_frame',
        type: 'box',
        parentNode: animGroup,
        center: [0, 0.004 * S, L.bridgeZ],
        halfExtents: [L.templeHalfW + 0.012 * S, L.rOuterRim + 0.008 * S, 0.028 * S],
        layer: 'equipment'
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