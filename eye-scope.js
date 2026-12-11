// Asset: eye_scope | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Tactical Ocular Eye Scope (face_wear) with flip-up scope frame, foldable temples & rotating reticle core.

export const meta = {
    id: 'eye_scope',
    name: 'Tactical Ocular Eye Scope',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'hinge_mechanism',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_face', 'flip_up_scope', 'foldable_temples'],
    sceneTags: ['eyewear', 'face_wear', 'scope', 'tactical', 'scifi', 'wearable'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'tactical_slate', options: ['tactical_slate', 'brass_artificer', 'cyber_cobalt'] },
        fitClearance: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.2, step: 0.05 },
        scopeLength: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.35, step: 0.1 },
        hasSideSensor: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Tactical Deployed', values: { colorway: 'tactical_slate', fitClearance: 1.0, scopeLength: 1.0, hasSideSensor: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Scout', values: { colorway: 'tactical_slate', fitClearance: 0.9, scopeLength: 0.75, hasSideSensor: false, openAmount: 0.5, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Artificer Long-Range', values: { colorway: 'brass_artificer', fitClearance: 1.15, scopeLength: 1.35, hasSideSensor: true, openAmount: 0.0, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Recon HUD', values: { colorway: 'cyber_cobalt', fitClearance: 1.05, scopeLength: 1.1, hasSideSensor: true, openAmount: 0.0, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Flipped Standby', values: { colorway: 'brass_artificer', fitClearance: 1.0, scopeLength: 1.25, hasSideSensor: false, openAmount: 1.0, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['scifi_recon_helm', 'tactical_backpack', 'laser_rangefinder_pistol', 'cyber_visor_goggles'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, strictLayout, lodSeg,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeTaperedTube, makeLatheProfile, makeBeveledExtrude,
        makeCogPoints, makeRecessedPanel, makeCurvedPatch,
        makeCanvasDecal, mountSurfaceDecal,
        inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['tactical_slate', 'brass_artificer', 'cyber_cobalt'], 'tactical_slate');
    const fitClearance = clamp(options.fitClearance, 0.9, 1.2, 1.0);
    const scopeLength = clamp(options.scopeLength, 0.75, 1.35, 1.0);
    const hasSideSensor = options.hasSideSensor !== undefined ? Boolean(options.hasSideSensor) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, fitClearance, scopeLength, hasSideSensor, openAmount, nightMode, scale: S });

    const PALETTES = {
        tactical_slate: { primary: '#3A414A', trim: '#525964', hardware: '#B8C4D0', rubber: '#2E333B', glass: '#8FD3F4', core: '#00E5FF' },
        brass_artificer: { primary: '#6E4726', trim: '#5A3A22', hardware: '#D4A24C', rubber: '#3A414A', glass: '#8FD3F4', core: '#FF9E2C' },
        cyber_cobalt: { primary: '#2F6FD6', trim: '#3A414A', hardware: '#B8C4D0', rubber: '#2E333B', glass: '#8FD3F4', core: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.tactical_slate;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('face_wear', { fitClearance, buildWidth: roleProfile.hostBuildWidth });

    const L = strictLayout({
        S,
        templeHalfW: (clr.templeHalfW || 0.165) * S,
        templeLen: (clr.templeLen || 0.215) * S,
        bridgeZ: (clr.bridgeZ || 0.028) * S,
        browY: 0.046 * S,
        templeY: 0.032 * S,
        templeHingeZ: 0.008 * S,
        eyeOffsetX: 0.068 * S * (0.94 + 0.06 * fitClearance),
        eyeY: 0.002 * S,
        eyeLocalY: -0.044 * S,
        rBarrelRear: 0.044 * S,
        rBarrelMid: 0.038 * S,
        rLensFront: 0.043 * S,
        rFocusOut: 0.044 * S,
        rFocusIn: 0.039 * S,
        rReticle: 0.035 * S,
        zScopeRear: -0.006 * S,
        zScopeMid: (0.022 + 0.048 * scopeLength) * S,
        zScopeFront: (0.024 + 0.096 * scopeLength) * S,
        scopeLenTotal: (0.102 * scopeLength) * S
    });

    const isArtificer = colorway === 'brass_artificer';
    const matPrimary = makeMat('mat_scope_primary', 'primary_surface', {
        color: pal.primary,
        roughness: isArtificer ? 0.70 : 0.44,
        metalness: isArtificer ? 0.05 : 0.14,
        microKind: isArtificer ? 'leather' : 'panel_lines'
    });
    const matTrim = makeMat('mat_scope_trim', 'secondary_trim', {
        color: pal.trim,
        roughness: 0.60,
        metalness: 0.12,
        microKind: 'knurled_grip'
    });
    const matHardware = makeMat('mat_scope_hardware', 'metal_hardware', {
        color: pal.hardware,
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.90
    });
    const matRubber = makeMat('mat_scope_rubber', 'secondary_trim', {
        color: pal.rubber,
        roughness: 0.88,
        metalness: 0.02,
        microKind: 'rubber'
    });
    const matGlass = makeMat('mat_scope_glass', 'glass_clear', {
        color: pal.glass,
        roughness: 0.10,
        metalness: 0.18,
        transparent: true,
        opacity: 0.44,
        side: THREE.FrontSide,
        depthWrite: false
    });
    const matCore = makeMat('mat_scope_core', 'emissive_core', {
        color: pal.core,
        roughness: 0.12,
        metalness: 0.10,
        emissive: pal.core,
        emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: pal.core,
        dayEmissiveIntensity: 0.28,
        nightEmissive: pal.core,
        nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matReticleDecal = makeCanvasDecal('mat_scope_reticle', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.44;
        ctx.fillStyle = '#0B131E';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.core;
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.84, 0, Math.PI * 2);
        ctx.stroke();
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.46, 0, Math.PI * 2);
        ctx.stroke();
        for (let i = 0; i < 4; i++) {
            const a = i * Math.PI * 0.5;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * r * 0.22, cy + Math.sin(a) * r * 0.22);
            ctx.lineTo(cx + Math.cos(a) * r * 0.92, cy + Math.sin(a) * r * 0.92);
            ctx.stroke();
        }
        for (let i = 0; i < 12; i++) {
            const a = (i / 12) * Math.PI * 2;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * r * 0.72, cy + Math.sin(a) * r * 0.72);
            ctx.lineTo(cx + Math.cos(a) * r * 0.84, cy + Math.sin(a) * r * 0.84);
            ctx.stroke();
        }
        ctx.fillStyle = pal.core;
        ctx.font = 'bold 28px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('4.0X', cx, cy - r * 0.52, w * 0.45);
        ctx.fillText('LOCK', cx, cy + r * 0.66, w * 0.45);
    }, {
        size: 512,
        clipCircle: true,
        roughness: 0.18,
        metalness: 0.10,
        emissive: pal.core,
        emissiveIntensity: nightMode ? 1.25 : 0.35,
        dayEmissive: pal.core,
        dayEmissiveIntensity: 0.35,
        nightEmissive: pal.core,
        nightEmissiveIntensity: 1.25,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.tactical_slate;
        if (matByName.mat_scope_primary) matByName.mat_scope_primary.color.set(p.primary);
        if (matByName.mat_scope_trim) matByName.mat_scope_trim.color.set(p.trim);
        if (matByName.mat_scope_hardware) matByName.mat_scope_hardware.color.set(p.hardware);
        if (matByName.mat_scope_rubber) matByName.mat_scope_rubber.color.set(p.rubber);
        if (matByName.mat_scope_core) {
            matByName.mat_scope_core.color.set(p.core);
            setDayEmissive(matByName.mat_scope_core, p.core, 0.28);
            setNightEmissive(matByName.mat_scope_core, p.core, 1.45);
        }
        if (matByName.mat_scope_reticle) {
            setDayEmissive(matByName.mat_scope_reticle, p.core, 0.35);
            setNightEmissive(matByName.mat_scope_reticle, p.core, 1.25);
        }
    });

    // ---- 1. Static Brow Chassis & Nose Bridge (animGroup) ----
    const browPts = [
        [-L.templeHalfW, L.templeY, L.templeHingeZ],
        [-L.templeHalfW * 0.62, L.browY * 0.94, L.bridgeZ * 0.96],
        [0, L.browY, L.bridgeZ],
        [L.templeHalfW * 0.62, L.browY * 0.94, L.bridgeZ * 0.96],
        [L.templeHalfW, L.templeY, L.templeHingeZ]
    ];
    const browBar = markNamedPart(makeMesh('brow_bar_main', makeTaperedTube(browPts, [0.011 * S, 0.014 * S, 0.015 * S, 0.014 * S, 0.011 * S], lodSeg(18, 12), lodSeg(8, 6), { profile: 'rect', aspect: 0.72, normalHint: [0, 1, 0] }), matPrimary));
    animGroup.add(browBar);

    const browTrimBar = makeMesh('brow_trim_strip', makeTaperedTube([
        [-L.templeHalfW * 0.72, L.browY * 0.96 + 0.008 * S, L.bridgeZ * 0.98],
        [0, L.browY + 0.009 * S, L.bridgeZ + 0.004 * S],
        [L.templeHalfW * 0.72, L.browY * 0.96 + 0.008 * S, L.bridgeZ * 0.98]
    ], 0.0055 * S, lodSeg(14, 8), 6, { profile: 'd_trim', normalHint: [0, 1, 0] }), matHardware);
    animGroup.add(browTrimBar);

    const noseArchPts = [
        [-0.028 * S, -0.014 * S, L.bridgeZ * 0.55],
        [-0.018 * S, 0.018 * S, L.bridgeZ * 0.85],
        [0, L.browY - 0.004 * S, L.bridgeZ * 0.92],
        [0.018 * S, 0.018 * S, L.bridgeZ * 0.85],
        [0.028 * S, -0.014 * S, L.bridgeZ * 0.55]
    ];
    animGroup.add(markNamedPart(makeMesh('nose_bridge_arch', makeTaperedTube(noseArchPts, 0.0068 * S, lodSeg(14, 8), 6), matTrim)));

    for (const [idx, sgn] of [-1, 1].entries()) {
        const tag = idx === 0 ? 'r' : 'l';
        const pad = makeMesh(`nose_pad_${tag}`, makeRoundedBox(0.012 * S, 0.022 * S, 0.014 * S, 0.004 * S, 2, 2.4), matRubber);
        pad.position.set(sgn * 0.024 * S, -0.010 * S, L.bridgeZ * 0.42);
        pad.rotation.set(0.15, -sgn * 0.32, sgn * 0.12);
        animGroup.add(pad);

        const lug = makeMesh(`temple_hinge_lug_${tag}`, makeRoundedBox(0.022 * S, 0.024 * S, 0.024 * S, 0.005 * S, 2, 2.4), matHardware);
        lug.position.set(sgn * L.templeHalfW, L.templeY, L.templeHingeZ);
        animGroup.add(lug);
    }

    const hingeBarrelGeo = makeLatheProfile([
        [0, -0.028 * S], [0.011 * S, -0.028 * S], [0.013 * S, -0.022 * S],
        [0.013 * S, 0.022 * S], [0.011 * S, 0.028 * S], [0, 0.028 * S]
    ], lodSeg(14, 10));
    const hingeBarrel = markNamedPart(makeMesh('brow_hinge_knuckle', hingeBarrelGeo, matHardware));
    hingeBarrel.position.set(0, L.browY, L.bridgeZ + 0.008 * S);
    hingeBarrel.rotation.z = Math.PI * 0.5;
    animGroup.add(hingeBarrel);

    // ---- 2. Foldable Temple Arms (temple_l_pivot & temple_r_pivot) ----
    const templePivots = {};
    for (const [idx, side] of ['l', 'r'].entries()) {
        const sgn = idx === 0 ? 1 : -1;
        const tPivot = markNamedPart(mountPivotAtLocal(`temple_${side}_pivot`, animGroup, [sgn * L.templeHalfW, L.templeY, L.templeHingeZ], {
            role: 'temple_fold',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: { y: idx === 0 ? [0, 90] : [-90, 0] }
        }));
        templePivots[side] = tPivot;

        const armPts = [
            [0, 0, 0.004 * S],
            [sgn * 0.006 * S, 0.002 * S, -L.templeLen * 0.36],
            [sgn * 0.004 * S, -0.002 * S, -L.templeLen * 0.72],
            [-sgn * 0.006 * S, -0.024 * S, -L.templeLen * 0.94],
            [-sgn * 0.012 * S, -0.044 * S, -L.templeLen]
        ];
        const armMesh = markNamedPart(makeMesh(`temple_arm_${side}`, makeTaperedTube(armPts, [0.009 * S, 0.010 * S, 0.009 * S, 0.008 * S, 0.006 * S], lodSeg(16, 10), 6, { profile: 'rect', aspect: 1.35, normalHint: [0, 1, 0] }), matPrimary));
        tPivot.add(armMesh);

        const earPadPts = [
            [sgn * 0.004 * S, -0.003 * S, -L.templeLen * 0.68],
            [-sgn * 0.006 * S, -0.024 * S, -L.templeLen * 0.94],
            [-sgn * 0.012 * S, -0.045 * S, -L.templeLen * 1.02]
        ];
        tPivot.add(makeMesh(`temple_ear_sleeve_${side}`, makeTaperedTube(earPadPts, [0.011 * S, 0.0115 * S, 0.0085 * S], lodSeg(10, 6), 6), matRubber));

        const badge = makeMesh(`temple_side_plate_${side}`, makeRoundedBox(0.008 * S, 0.018 * S, 0.056 * S, 0.003 * S, 2, 2.4), matHardware);
        badge.position.set(sgn * 0.009 * S, 0.001 * S, -L.templeLen * 0.34);
        tPivot.add(badge);

        if (side === 'r') {
            const battPack = markNamedPart(makeMesh('temple_battery_pack_r', makeRoundedBox(0.024 * S, 0.030 * S, 0.054 * S, 0.007 * S, 2, 2.5), matTrim));
            battPack.position.set(-0.014 * S, 0.002 * S, -L.templeLen * 0.56);
            const battCap = makeMesh('temple_battery_cap_r', makeRoundedBox(0.028 * S, 0.012 * S, 0.020 * S, 0.003 * S, 2, 2.4), matHardware);
            battCap.position.set(-0.014 * S, 0.014 * S, -L.templeLen * 0.56);
            const battLed = makeMesh('temple_battery_led_r', makeRoundedBox(0.006 * S, 0.006 * S, 0.012 * S, 0.002 * S, 2, 2.2), matCore, false);
            battLed.position.set(-0.025 * S, 0.005 * S, -L.templeLen * 0.50);
            tPivot.add(battPack, battCap, battLed);
        }

        addCollider({
            name: `col_temple_${side}`,
            type: 'box',
            parentNode: tPivot,
            center: [0, -0.010 * S, -L.templeLen * 0.5],
            halfExtents: [0.018 * S, 0.026 * S, L.templeLen * 0.52],
            layer: 'equipment'
        });
    }

    // ---- 3. Flip-Up Optical Scope Assembly (frame_flip_pivot -> frame_flip_offset) ----
    const frameFlipPivot = markNamedPart(mountPivotAtLocal('frame_flip_pivot', animGroup, [0, L.browY, L.bridgeZ + 0.008 * S], {
        role: 'scope_flip',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-95, 0] },
        defaultOpenRatio: openAmount
    }));
    const flipAngleRad = -openAmount * (85 * Math.PI / 180);
    const frameFlipOffset = makeOffsetGroup(frameFlipPivot, 'frame_flip_offset', { rot: [flipAngleRad, 0, 0] });

    const yokeStem = makeMesh('scope_yoke_stem', makeRoundedBox(0.026 * S, 0.052 * S, 0.022 * S, 0.006 * S, 2, 2.4), matTrim);
    yokeStem.position.set(0, L.eyeLocalY * 0.52, 0.004 * S);
    const yokeBar = markNamedPart(makeMesh('scope_yoke_bar', makeRoundedBox(L.eyeOffsetX * 2.08, 0.022 * S, 0.024 * S, 0.006 * S, 2, 2.4), matPrimary));
    yokeBar.position.set(0, L.eyeLocalY, 0.012 * S);
    frameFlipOffset.add(yokeStem, yokeBar);

    for (const sgn of [-1, 1]) {
        const rivet = makeMesh(`yoke_rivet_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.010 * S, 0.010 * S, 0.010 * S, 0.003 * S, 2, 2.2), matHardware);
        rivet.position.set(sgn * 0.020 * S, L.eyeLocalY, 0.022 * S);
        frameFlipOffset.add(rivet);
    }

    // Right-Eye Hero Telescoping Scope (-X)
    const sx = -L.eyeOffsetX;
    const sy = L.eyeLocalY;

    const eyecupGeo = makeLatheProfile([
        [0, 0],
        [L.rBarrelRear * 0.96, 0],
        [L.rBarrelRear * 1.04, 0.006 * S],
        [L.rBarrelRear * 0.88, 0.022 * S],
        [0, 0.022 * S]
    ], lodSeg(18, 12));
    const eyecup = markNamedPart(makeMesh('scope_eyecup_rubber', eyecupGeo, matRubber));
    eyecup.position.set(sx, sy, L.zScopeRear - 0.014 * S);
    eyecup.rotation.x = Math.PI * 0.5;
    frameFlipOffset.add(eyecup);

    const barrelRearGeo = makeLatheProfile([
        [0, 0],
        [L.rBarrelRear * 0.90, 0],
        [L.rBarrelRear, 0.006 * S],
        [L.rBarrelRear, 0.032 * S],
        [L.rBarrelMid, 0.038 * S],
        [0, 0.038 * S]
    ], lodSeg(20, 14));
    const barrelRear = markNamedPart(makeMesh('scope_housing_rear', barrelRearGeo, matPrimary));
    barrelRear.position.set(sx, sy, L.zScopeRear + 0.004 * S);
    barrelRear.rotation.x = Math.PI * 0.5;
    frameFlipOffset.add(barrelRear);

    const midLen = Math.max(0.026 * S, L.zScopeFront - L.zScopeRear - 0.056 * S);
    const barrelMidGeo = makeLatheProfile([
        [0, 0],
        [L.rBarrelMid, 0],
        [L.rBarrelMid, midLen * 0.72],
        [L.rLensFront * 1.06, midLen * 0.86],
        [L.rLensFront * 1.08, midLen],
        [0, midLen]
    ], lodSeg(20, 14));
    const barrelMid = markNamedPart(makeMesh('scope_barrel_main', barrelMidGeo, matTrim));
    barrelMid.position.set(sx, sy, L.zScopeRear + 0.036 * S);
    barrelMid.rotation.x = Math.PI * 0.5;
    frameFlipOffset.add(barrelMid);

    const focusCogPts = makeCogPoints(16, L.rFocusOut, L.rFocusIn, 0.52);
    const focusRing = markNamedPart(makeMesh('scope_focus_ring', makeBeveledExtrude(focusCogPts, 0.018 * S, 0.0025 * S, { axis: 'z', bevelSegments: 2 }), matHardware));
    focusRing.position.set(sx, sy, L.zScopeRear + 0.044 * S + midLen * 0.36);
    frameFlipOffset.add(focusRing);

    const hoodLen = 0.026 * S;
    const hoodGeo = makeLatheProfile([
        [0, 0],
        [L.rLensFront * 1.06, 0],
        [L.rLensFront * 1.14, hoodLen * 0.30],
        [L.rLensFront * 1.14, hoodLen],
        [L.rLensFront * 0.94, hoodLen],
        [L.rLensFront * 0.94, hoodLen * 0.25],
        [0, hoodLen * 0.25]
    ], lodSeg(20, 14));
    const hoodMesh = markNamedPart(makeMesh('scope_objective_hood', hoodGeo, matPrimary));
    hoodMesh.position.set(sx, sy, L.zScopeRear + 0.032 * S + midLen);
    hoodMesh.rotation.x = Math.PI * 0.5;
    frameFlipOffset.add(hoodMesh);

    const zLensSurface = L.zScopeRear + 0.032 * S + midLen + hoodLen * 0.62;
    const lensGeo = makeLatheProfile([
        [0, 0],
        [L.rLensFront * 0.92, 0],
        [L.rLensFront * 0.92, 0.004 * S],
        [L.rLensFront * 0.58, 0.011 * S],
        [0, 0.013 * S]
    ], lodSeg(18, 12));
    const frontLens = markNamedPart(makeMesh('scope_objective_glass', lensGeo, matGlass, false));
    frontLens.position.set(sx, sy, zLensSurface);
    frontLens.rotation.x = Math.PI * 0.5;
    frameFlipOffset.add(frontLens);

    // Core Pivot: Rotating Reticle Chamber
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', frameFlipOffset, [sx, sy, zLensSurface - 0.008 * S], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 14, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const reticleCirclePts = [];
    const segC = 20;
    for (let i = 0; i < segC; i++) {
        const a = (i / segC) * Math.PI * 2;
        reticleCirclePts.push([Math.cos(a) * L.rReticle, Math.sin(a) * L.rReticle]);
    }
    const reticlePlate = makeMesh('scope_reticle_plate', makeBeveledExtrude(reticleCirclePts, 0.004 * S, 0.001 * S, { axis: 'z' }), matRubber, false);
    corePivot.add(reticlePlate);
    mountSurfaceDecal('scope_reticle_decal', reticlePlate, matReticleDecal, [L.rReticle * 1.72, L.rReticle * 1.72], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, parent: corePivot
    });

    const reticleRing = makeMesh('scope_reticle_emissive_ring', new THREE.TorusGeometry(L.rReticle * 0.96, 0.0032 * S, 8, lodSeg(20, 14)), matCore, false);
    reticleRing.position.set(0, 0, 0.004 * S);
    corePivot.add(reticleRing);

    // Top Elevation & Outer Windage Turret Dials
    const dialGeo = makeLatheProfile([
        [0, 0], [0.013 * S, 0], [0.015 * S, 0.004 * S],
        [0.015 * S, 0.015 * S], [0.012 * S, 0.018 * S], [0, 0.018 * S]
    ], lodSeg(14, 10));
    const topDial = markNamedPart(makeMesh('scope_elevation_dial', dialGeo, matHardware));
    topDial.position.set(sx, sy + L.rBarrelRear * 0.88, L.zScopeRear + 0.022 * S);
    const sideDial = makeMesh('scope_windage_dial', dialGeo, matHardware);
    sideDial.position.set(sx - L.rBarrelRear * 0.88, sy, L.zScopeRear + 0.022 * S);
    sideDial.rotation.z = Math.PI * 0.5;
    frameFlipOffset.add(topDial, sideDial);

    // Left-Eye Translucent Tactical HUD Monocle (+X)
    const hudArmPts = [
        [L.eyeOffsetX * 0.42, sy, 0.016 * S],
        [L.eyeOffsetX * 1.02, sy + 0.028 * S, 0.024 * S],
        [L.eyeOffsetX * 1.48, sy + 0.004 * S, 0.026 * S]
    ];
    frameFlipOffset.add(markNamedPart(makeMesh('hud_monocle_bracket', makeTaperedTube(hudArmPts, [0.008 * S, 0.0075 * S, 0.0065 * S], lodSeg(12, 8), 6, { profile: 'rect', aspect: 0.85, normalHint: [0, 1, 0] }), matTrim)));

    const hudLens = markNamedPart(makeMesh('hud_monocle_glass', makeCurvedPatch(0.088 * S, 0.056 * S, 0.005 * S, 0.35, 0.12, { segX: 10, segY: 6, oval: 0.25 }), matGlass, false));
    hudLens.position.set(L.eyeOffsetX * 0.96, sy - 0.002 * S, 0.028 * S);
    const hudLed = makeMesh('hud_status_led', makeRoundedBox(0.024 * S, 0.006 * S, 0.008 * S, 0.002 * S, 2, 2.2), matCore, false);
    hudLed.position.set(L.eyeOffsetX * 0.96, sy + 0.029 * S, 0.026 * S);
    frameFlipOffset.add(hudLens, hudLed);

    // ---- 4. Optional Asymmetric Side Laser Rangefinder Pod (hasSideSensor) ----
    if (hasSideSensor) {
        const podX = sx - L.rBarrelMid - 0.024 * S;
        const podY = sy - 0.008 * S;
        const podZ = L.zScopeMid;

        const clampBlock = makeMesh('sensor_mount_clamp', makeRoundedBox(0.032 * S, 0.026 * S, 0.034 * S, 0.005 * S, 2, 2.4), matHardware);
        clampBlock.position.set(sx - L.rBarrelMid - 0.006 * S, podY, podZ);

        const podBody = markNamedPart(makeMesh('sensor_rangefinder_pod', makeRecessedPanel(0.034 * S, 0.036 * S, 0.068 * S, 0.006 * S, 0.010 * S, 0.004 * S, { face: '+z' }), matPrimary));
        podBody.position.set(podX, podY, podZ);

        const laserGeo = makeLatheProfile([
            [0, 0], [0.009 * S, 0], [0.009 * S, 0.008 * S], [0.005 * S, 0.012 * S], [0, 0.012 * S]
        ], lodSeg(12, 8));
        const laserEmitter = makeMesh('sensor_laser_emitter', laserGeo, matCore, false);
        laserEmitter.position.set(podX, podY, podZ + 0.028 * S);
        laserEmitter.rotation.x = Math.PI * 0.5;

        const antennaPts = [
            [podX - 0.008 * S, podY + 0.014 * S, podZ - 0.020 * S],
            [podX - 0.016 * S, podY + 0.056 * S, podZ - 0.036 * S],
            [podX - 0.020 * S, podY + 0.092 * S, podZ - 0.048 * S]
        ];
        const antennaWhip = markNamedPart(makeMesh('sensor_antenna_whip', makeTaperedTube(antennaPts, [0.0045 * S, 0.0032 * S, 0.0022 * S], lodSeg(10, 6), 6), matHardware));
        const antennaTip = makeMesh('sensor_antenna_tip', makeRoundedBox(0.008 * S, 0.008 * S, 0.008 * S, 0.003 * S, 2, 2.2), matCore, false);
        antennaTip.position.set(podX - 0.020 * S, podY + 0.092 * S, podZ - 0.048 * S);

        const cablePts = [
            [podX + 0.006 * S, podY + 0.012 * S, podZ - 0.028 * S],
            [podX + 0.022 * S, podY + 0.024 * S, 0.006 * S],
            [sx + 0.012 * S, sy + 0.012 * S, 0.012 * S]
        ];
        const dataCable = makeMesh('sensor_data_cable', makeTaperedTube(cablePts, 0.0042 * S, lodSeg(10, 6), 6), matRubber);

        frameFlipOffset.add(clampBlock, podBody, laserEmitter, antennaWhip, antennaTip, dataCable);
    }

    // ---- 5. Sockets & Analytical Colliders ----
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'face_wear' });
    addSocket('optic_rail', frameFlipOffset, [sx, sy + L.rBarrelRear + 0.014 * S, L.zScopeMid], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addCollider({
        name: 'col_brow_frame',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.browY * 0.55, L.bridgeZ * 0.65],
        halfExtents: [L.templeHalfW * 1.04, 0.036 * S, 0.028 * S],
        layer: 'equipment'
    });
    addCollider({
        name: 'col_scope_assembly',
        type: 'box',
        parentNode: frameFlipOffset,
        center: [hasSideSensor ? -0.014 * S : 0, L.eyeLocalY, L.zScopeMid],
        halfExtents: [L.eyeOffsetX * (hasSideSensor ? 1.55 : 1.32), L.rLensFront * 1.25, L.scopeLenTotal * 0.68],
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