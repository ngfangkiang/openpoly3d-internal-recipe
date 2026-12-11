// Asset: eyepatch | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Sculpted wearable face_wear eyepatch with host-envelope clearance, rear buckle harness & flip-up loupe hinge.

export const meta = {
    id: 'eyepatch',
    name: 'Corsair Eyepatch',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'hinge_mechanism',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_face', 'flip_up_optic'],
    sceneTags: ['eyepatch', 'wearable', 'face_wear', 'pirate', 'optic', 'accessory'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'corsair_leather', options: ['corsair_leather', 'velvet_royal', 'cyber_optic'] },
        side: { type: 'select', group: 'structure', default: 'left', options: ['left', 'right'] },
        hasFlipLens: { type: 'boolean', group: 'structure', default: true },
        fitClearance: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.2, step: 0.05 },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Corsair Classic', values: { colorway: 'corsair_leather', side: 'left', hasFlipLens: true, fitClearance: 1.0, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Minimal Patch', values: { colorway: 'corsair_leather', side: 'left', hasFlipLens: false, fitClearance: 0.9, openAmount: 0.0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Royal Admiral', values: { colorway: 'velvet_royal', side: 'left', hasFlipLens: true, fitClearance: 1.2, openAmount: 0.5, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Cyber Night Optic', values: { colorway: 'cyber_optic', side: 'right', hasFlipLens: true, fitClearance: 1.05, openAmount: 0.25, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Velvet Right Patch', values: { colorway: 'velvet_royal', side: 'right', hasFlipLens: false, fitClearance: 1.0, openAmount: 0.0, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['tricorn_captain_hat', 'brass_spyglass', 'flintlock_pistol', 'corsair_cutlass'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, strictLayout,
        makeGroup, makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeCurvedPatch, makeTaperedTube, makeLatheProfile, makeBeveledExtrude,
        makeCanvasDecal, mountSurfaceDecal,
        inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['corsair_leather', 'velvet_royal', 'cyber_optic'], 'corsair_leather');
    const side = pick(options.side, ['left', 'right'], 'left');
    const hasFlipLens = options.hasFlipLens !== undefined ? Boolean(options.hasFlipLens) : true;
    const fitClearance = clamp(options.fitClearance, 0.9, 1.2, 1.0);
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, side, hasFlipLens, fitClearance, openAmount, nightMode, scale: S });

    const PALETTES = {
        corsair_leather: { patch: '#5A3A22', strap: '#3E2616', pad: '#2C221C', metal: '#D4A24C', glass: '#8FD3F4', emissive: '#FF9E2C', decalInk: '#F6E2B3' },
        velvet_royal: { patch: '#8E2438', strap: '#3B202C', pad: '#261820', metal: '#E2B857', glass: '#9CE0FF', emissive: '#FF3B6B', decalInk: '#FFF2C6' },
        cyber_optic: { patch: '#3A414A', strap: '#262C34', pad: '#1C2026', metal: '#B8C4D0', glass: '#7CE8FF', emissive: '#00E5FF', decalInk: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.corsair_leather;
    const sgn = side === 'left' ? 1 : -1;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('face_wear', { headH: 0.42, fitClearance, buildWidth: roleProfile.hostBuildWidth });

    const baseTempleHalfW = (clr.templeHalfW || 0.195 * fitClearance) * S;
    const baseHeadDepth = (clr.innerRz ? clr.innerRz * 1.92 : 0.37 * fitClearance) * S;
    const baseBridgeZ = (clr.bridgeZ || 0.016) * S;

    const L = strictLayout({
        S,
        sgn,
        templeHalfW: Math.max(0.185 * S * fitClearance, baseTempleHalfW),
        headDepth: Math.max(0.34 * S * fitClearance, baseHeadDepth),
        bridgeZ: baseBridgeZ,
        eyeX: 0.072 * S * (0.94 + 0.06 * fitClearance),
        cupW: 0.118 * S,
        cupH: 0.102 * S,
        cupThick: 0.016 * S,
        cupZ: baseBridgeZ + 0.008 * S,
        strapW: 0.018 * S,
        strapThick: 0.007 * S,
        rLens: 0.044 * S,
        rRing: 0.013 * S,
        rPin: 0.005 * S,
        rRivet: 0.0055 * S,
        hingeY: 0.054 * S,
        hingeZ: baseBridgeZ + 0.022 * S
    });

    const isCyber = colorway === 'cyber_optic';
    const matPatch = makeMat('mat_patch_primary', 'primary_surface', {
        color: pal.patch,
        roughness: isCyber ? 0.44 : 0.72,
        metalness: isCyber ? 0.14 : 0.03,
        microKind: isCyber ? 'carbon_weave' : (colorway === 'velvet_royal' ? 'cloth_fold' : 'leather')
    });
    const matStrap = makeMat('mat_patch_strap', 'secondary_trim', {
        color: pal.strap,
        roughness: isCyber ? 0.64 : 0.76,
        metalness: isCyber ? 0.08 : 0.02,
        microKind: isCyber ? 'rubber' : 'leather'
    });
    const matPad = makeMat('mat_inner_pad', 'cloth_accent', {
        color: pal.pad,
        roughness: 0.88,
        metalness: 0.02,
        microKind: 'cloth_fold'
    });
    const matMetal = makeMat('mat_patch_hardware', 'metal_hardware', {
        color: pal.metal,
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_lens_glass', 'glass_clear', {
        color: pal.glass,
        roughness: 0.10,
        metalness: 0.14,
        transparent: true,
        opacity: 0.46,
        depthWrite: false
    });
    const matCore = makeMat('mat_optic_core', 'emissive_core', {
        color: pal.emissive,
        roughness: 0.14,
        metalness: 0.10,
        emissive: pal.emissive,
        emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: pal.emissive,
        dayEmissiveIntensity: 0.22,
        nightEmissive: pal.emissive,
        nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matCrest = makeCanvasDecal('mat_patch_crest', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.36;
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = pal.decalInk;
        ctx.fillStyle = pal.decalInk;
        ctx.lineWidth = 8;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.stroke();

        ctx.lineWidth = 5;
        for (let i = 0; i < 8; i++) {
            const ang = (i * Math.PI) / 4;
            const inner = i % 2 === 0 ? r * 0.24 : r * 0.44;
            const outer = i % 2 === 0 ? r * 0.92 : r * 0.72;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(ang) * inner, cy + Math.sin(ang) * inner);
            ctx.lineTo(cx + Math.cos(ang) * outer, cy + Math.sin(ang) * outer);
            ctx.stroke();
        }
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.18, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 256,
        clipCircle: true,
        roughness: 0.40,
        metalness: 0.22,
        dayEmissive: isCyber ? pal.emissive : '#000000',
        dayEmissiveIntensity: isCyber ? 0.2 : 0,
        nightEmissive: pal.emissive,
        nightEmissiveIntensity: isCyber ? 0.9 : 0.15
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.corsair_leather;
        if (matByName.mat_patch_primary) matByName.mat_patch_primary.color.set(p.patch);
        if (matByName.mat_patch_strap) matByName.mat_patch_strap.color.set(p.strap);
        if (matByName.mat_inner_pad) matByName.mat_inner_pad.color.set(p.pad);
        if (matByName.mat_patch_hardware) matByName.mat_patch_hardware.color.set(p.metal);
        if (matByName.mat_lens_glass) matByName.mat_lens_glass.color.set(p.glass);
        if (matByName.mat_optic_core) {
            matByName.mat_optic_core.color.set(p.emissive);
            setDayEmissive(matByName.mat_optic_core, p.emissive, 0.22);
            setNightEmissive(matByName.mat_optic_core, p.emissive, 1.45);
        }
    });

    // 1. Primary Eyepatch Cup Assembly
    const cupGroup = markNamedPart(makeGroup('eyepatch_cup_group'));
    cupGroup.position.set(L.sgn * L.eyeX, 0, L.cupZ);
    cupGroup.rotation.y = L.sgn * 0.18;
    animGroup.add(cupGroup);

    const cupShell = markNamedPart(makeMesh(
        'eyepatch_cup_shell',
        makeCurvedPatch(L.cupW, L.cupH, L.cupThick, 2.3 / L.S, 1.5 / L.S, { segX: 16, segY: 14, oval: 0.92 }),
        matPatch
    ));
    cupGroup.add(cupShell);

    const innerPad = makeMesh(
        'eyepatch_inner_pad',
        makeCurvedPatch(L.cupW * 0.88, L.cupH * 0.86, L.cupThick * 0.65, 2.2 / L.S, 1.4 / L.S, { segX: 12, segY: 10, oval: 0.90 }),
        matPad
    );
    innerPad.position.set(0, 0, -0.006 * L.S);
    cupGroup.add(innerPad);

    const rimPts = [];
    const rimCount = 24;
    for (let i = 0; i < rimCount; i++) {
        const a = (i / rimCount) * Math.PI * 2;
        const rx = Math.cos(a) * (L.cupW * 0.49);
        const ry = Math.sin(a) * (L.cupH * 0.49);
        const rz = -((rx * rx) * (1.15 / L.S) + (ry * ry) * (0.75 / L.S)) + 0.002 * L.S;
        rimPts.push([rx, ry, rz]);
    }
    const rimBezel = markNamedPart(makeMesh(
        'eyepatch_rim_bezel',
        makeTaperedTube(rimPts, 0.0072 * L.S, 32, 8, { closed: true, profile: 'd_trim', aspect: 1.15, normalHint: [0, 0, 1] }),
        matMetal
    ));
    cupGroup.add(rimBezel);

    const centerRidge = makeMesh(
        'eyepatch_center_ridge',
        makeTaperedTube(
            [[-L.sgn * L.cupW * 0.28, L.cupH * 0.34, -0.003 * L.S], [0, 0, 0.0085 * L.S], [L.sgn * L.cupW * 0.28, -L.cupH * 0.34, -0.003 * L.S]],
            [0.004 * L.S, 0.0055 * L.S, 0.004 * L.S],
            12, 6, { profile: 'd_trim', normalHint: [0, 0, 1] }
        ),
        matStrap
    );
    cupGroup.add(centerRidge);

    mountSurfaceDecal('eyepatch_crest_decal', cupShell, matCrest, [L.cupW * 0.56, L.cupW * 0.56], {
        face: '+z',
        shape: 'circle',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto',
        parent: cupGroup
    });

    // Side Lug Clasps, D-Rings & Rivets
    const outerLugPos = [L.sgn * L.cupW * 0.47, 0.006 * L.S, -0.006 * L.S];
    const innerLugPos = [-L.sgn * L.cupW * 0.36, L.cupH * 0.36, -0.004 * L.S];

    const lugOuter = makeMesh('lug_clasp_outer', makeRoundedBox(0.022 * L.S, 0.028 * L.S, 0.016 * L.S, 0.005 * L.S, 2, 2.4), matMetal);
    lugOuter.position.set(outerLugPos[0], outerLugPos[1], outerLugPos[2]);
    const lugInner = makeMesh('lug_clasp_inner', makeRoundedBox(0.022 * L.S, 0.026 * L.S, 0.016 * L.S, 0.005 * L.S, 2, 2.4), matMetal);
    lugInner.position.set(innerLugPos[0], innerLugPos[1], innerLugPos[2]);
    lugInner.rotation.z = L.sgn * 0.55;
    cupGroup.add(lugOuter, lugInner);

    const ringGeo = new THREE.TorusGeometry(L.rRing, 0.0035 * L.S, 8, 16);
    const ringOuter = makeMesh('lug_ring_outer', ringGeo, matMetal);
    ringOuter.position.set(outerLugPos[0] + L.sgn * 0.010 * L.S, outerLugPos[1], outerLugPos[2] - 0.004 * L.S);
    ringOuter.rotation.y = L.sgn * 0.45;
    const ringInner = makeMesh('lug_ring_inner', ringGeo, matMetal);
    ringInner.position.set(innerLugPos[0] - L.sgn * 0.008 * L.S, innerLugPos[1] + 0.008 * L.S, innerLugPos[2] - 0.002 * L.S);
    ringInner.rotation.z = L.sgn * 0.55;
    cupGroup.add(ringOuter, ringInner);

    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    const rivetOffsets = [
        [outerLugPos[0] - L.sgn * 0.004 * L.S, outerLugPos[1] + 0.007 * L.S, outerLugPos[2] + 0.007 * L.S],
        [outerLugPos[0] - L.sgn * 0.004 * L.S, outerLugPos[1] - 0.007 * L.S, outerLugPos[2] + 0.007 * L.S],
        [innerLugPos[0] + L.sgn * 0.004 * L.S, innerLugPos[1] - 0.005 * L.S, innerLugPos[2] + 0.007 * L.S],
        [0, -L.cupH * 0.42, 0.003 * L.S]
    ];
    for (const [idx, rPos] of rivetOffsets.entries()) {
        const rv = makeMesh(`lug_rivet_${idx + 1}`, rivetGeo, matMetal);
        rv.position.set(rPos[0], rPos[1], rPos[2]);
        cupGroup.add(rv);
    }

    // 2. Secondary Host-Envelope Head Straps & Rear Buckle Assembly
    const mainStrapPts = [
        [L.sgn * (L.eyeX + L.cupW * 0.48), 0.006 * L.S, L.cupZ - 0.014 * L.S],
        [L.sgn * (L.templeHalfW * 0.94), 0.004 * L.S, -L.headDepth * 0.14],
        [L.sgn * L.templeHalfW, -0.004 * L.S, -L.headDepth * 0.50],
        [L.sgn * (L.templeHalfW * 0.72), -0.012 * L.S, -L.headDepth * 0.88],
        [0, -0.015 * L.S, -L.headDepth],
        [-L.sgn * (L.templeHalfW * 0.72), -0.010 * L.S, -L.headDepth * 0.88],
        [-L.sgn * L.templeHalfW, 0.004 * L.S, -L.headDepth * 0.50],
        [-L.sgn * (L.templeHalfW * 0.92), 0.032 * L.S, -L.headDepth * 0.12],
        [-L.sgn * (L.templeHalfW * 0.48), 0.056 * L.S, L.bridgeZ + 0.008 * L.S],
        [L.sgn * (L.eyeX - L.cupW * 0.34), L.cupH * 0.38, L.cupZ - 0.004 * L.S]
    ];
    const mainStrap = markNamedPart(makeMesh(
        'eyepatch_main_strap',
        makeTaperedTube(mainStrapPts, L.strapThick, 40, 10, { profile: 'strap', aspect: 2.5, normalHint: [0, 1, 0] }),
        matStrap
    ));
    animGroup.add(mainStrap);

    const browStrapPts = [
        [L.sgn * (L.eyeX + L.cupW * 0.46), 0.006 * L.S, L.cupZ - 0.014 * L.S],
        [L.sgn * (L.templeHalfW * 0.96), 0.034 * L.S, -L.headDepth * 0.16],
        [L.sgn * (L.templeHalfW * 0.92), 0.048 * L.S, -L.headDepth * 0.48],
        [L.sgn * (L.templeHalfW * 0.54), 0.022 * L.S, -L.headDepth * 0.86],
        [0, -0.015 * L.S, -L.headDepth]
    ];
    const browStrap = makeMesh(
        'eyepatch_brow_strap',
        makeTaperedTube(browStrapPts, L.strapThick * 0.78, 24, 8, { profile: 'strap', aspect: 2.1, normalHint: [0, 1, 0] }),
        matStrap
    );
    animGroup.add(browStrap);

    // Rear Buckle & Keeper (back_34 & top_down hero detail)
    const buckleGroup = markNamedPart(makeGroup('rear_buckle_group'));
    buckleGroup.position.set(0, -0.015 * L.S, -L.headDepth);
    animGroup.add(buckleGroup);

    const buckleShape = [
        [-0.024 * L.S, -0.018 * L.S],
        [0.024 * L.S, -0.018 * L.S],
        [0.024 * L.S, 0.018 * L.S],
        [-0.024 * L.S, 0.018 * L.S]
    ];
    const buckleHole = [
        [-0.014 * L.S, -0.010 * L.S],
        [0.014 * L.S, -0.010 * L.S],
        [0.014 * L.S, 0.010 * L.S],
        [-0.014 * L.S, 0.010 * L.S]
    ];
    const buckleFrame = makeMesh(
        'rear_buckle_frame',
        makeBeveledExtrude(buckleShape, 0.010 * L.S, 0.0025 * L.S, { axis: 'z', cornerRadius: 0.004 * L.S, holes: [buckleHole] }),
        matMetal
    );
    buckleFrame.position.set(0, 0, -0.004 * L.S);

    const bucklePin = makeMesh(
        'rear_buckle_pin',
        makeRoundedBox(0.005 * L.S, 0.032 * L.S, 0.006 * L.S, 0.0018 * L.S, 2, 2.2),
        matMetal
    );
    bucklePin.position.set(0, 0, -0.004 * L.S);

    const strapKeeper = makeMesh(
        'rear_strap_keeper',
        makeRoundedBox(0.012 * L.S, 0.028 * L.S, 0.016 * L.S, 0.003 * L.S, 2, 2.4),
        matPatch
    );
    strapKeeper.position.set(L.sgn * 0.036 * L.S, 0, 0.002 * L.S);

    const strapTail = makeMesh(
        'rear_strap_tail',
        makeTaperedTube(
            [[L.sgn * 0.018 * L.S, 0, -0.002 * L.S], [L.sgn * 0.052 * L.S, -0.003 * L.S, 0.001 * L.S], [L.sgn * 0.082 * L.S, -0.018 * L.S, -0.006 * L.S]],
            [L.strapThick * 0.85, L.strapThick * 0.78, L.strapThick * 0.55],
            12, 8, { profile: 'strap', aspect: 2.2, normalHint: [0, 1, 0] }
        ),
        matStrap
    );
    buckleGroup.add(buckleFrame, bucklePin, strapKeeper, strapTail);

    // 3. Articulated Flip-Up Hinge Mechanism (frame_flip_pivot)
    const hingeBase = makeMesh(
        'flip_hinge_base',
        makeRoundedBox(0.036 * L.S, 0.018 * L.S, 0.018 * L.S, 0.0045 * L.S, 2, 2.4),
        matMetal
    );
    hingeBase.position.set(L.sgn * L.eyeX, L.hingeY - 0.006 * L.S, L.hingeZ - 0.008 * L.S);
    hingeBase.rotation.y = L.sgn * 0.18;
    animGroup.add(hingeBase);

    const hingePin = makeMesh(
        'flip_hinge_pin',
        makeLatheProfile([[0, -0.022 * L.S], [L.rPin, -0.022 * L.S], [L.rPin, 0.022 * L.S], [0, 0.022 * L.S]], 10),
        matMetal
    );
    hingePin.position.set(L.sgn * L.eyeX, L.hingeY, L.hingeZ);
    hingePin.rotation.z = Math.PI * 0.5;
    hingePin.rotation.y = L.sgn * 0.18;
    animGroup.add(hingePin);

    const flipPivot = markNamedPart(mountPivotAtLocal('frame_flip_pivot', animGroup, [L.sgn * L.eyeX, L.hingeY, L.hingeZ], {
        role: 'visor_flip',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-95, 0] },
        defaultOpenRatio: openAmount
    }));

    const flipAngleRad = -openAmount * (85 * Math.PI / 180);
    const flipOffset = makeOffsetGroup(flipPivot, 'frame_flip_offset', { rot: [flipAngleRad, L.sgn * 0.18, 0], pos: [0, 0, 0] });

    const flipBrowTab = makeMesh(
        'flip_brow_tab',
        makeRoundedBox(0.032 * L.S, 0.022 * L.S, 0.014 * L.S, 0.004 * L.S, 2, 2.4),
        matMetal
    );
    flipBrowTab.position.set(0, -0.004 * L.S, 0.008 * L.S);
    flipOffset.add(flipBrowTab);

    if (hasFlipLens) {
        const flipArm = makeMesh(
            'flip_lens_arm',
            makeRoundedBox(0.016 * L.S, L.hingeY * 0.65, 0.010 * L.S, 0.003 * L.S, 2, 2.4),
            matMetal
        );
        flipArm.position.set(0, -L.hingeY * 0.34, 0.012 * L.S);
        flipOffset.add(flipArm);

        const lensGroup = markNamedPart(makeGroup('flip_lens_assembly'));
        lensGroup.position.set(0, -L.hingeY, 0.016 * L.S);
        flipOffset.add(lensGroup);

        const bezelGeo = makeLatheProfile([
            [L.rLens * 0.78, -0.010 * L.S],
            [L.rLens * 1.04, -0.010 * L.S],
            [L.rLens * 1.08, -0.003 * L.S],
            [L.rLens * 1.08, 0.008 * L.S],
            [L.rLens * 0.96, 0.014 * L.S],
            [L.rLens * 0.78, 0.014 * L.S],
            [L.rLens * 0.78, -0.010 * L.S]
        ], 24);
        const bezelMesh = markNamedPart(makeMesh('flip_lens_bezel', bezelGeo, matMetal));
        bezelMesh.rotation.x = Math.PI * 0.5;
        lensGroup.add(bezelMesh);

        const innerCollarGeo = makeLatheProfile([
            [L.rLens * 0.70, -0.008 * L.S],
            [L.rLens * 0.80, -0.008 * L.S],
            [L.rLens * 0.80, 0.010 * L.S],
            [L.rLens * 0.70, 0.010 * L.S],
            [L.rLens * 0.70, -0.008 * L.S]
        ], 20);
        const innerCollar = makeMesh('flip_lens_inner_collar', innerCollarGeo, matStrap);
        innerCollar.rotation.x = Math.PI * 0.5;
        lensGroup.add(innerCollar);

        const lensGlassGeo = makeLatheProfile([
            [0, -0.003 * L.S],
            [L.rLens * 0.76, -0.003 * L.S],
            [L.rLens * 0.76, 0.004 * L.S],
            [L.rLens * 0.52, 0.011 * L.S],
            [0, 0.014 * L.S]
        ], 20);
        const lensGlass = makeMesh('flip_lens_glass', lensGlassGeo, matGlass, false);
        lensGlass.rotation.x = Math.PI * 0.5;
        lensGroup.add(lensGlass);

        const opticRing = makeMesh('flip_optic_ring', new THREE.TorusGeometry(L.rLens * 0.68, 0.0032 * L.S, 8, 24), matCore, false);
        opticRing.position.set(0, 0, 0.009 * L.S);
        lensGroup.add(opticRing);

        const thumbTab = makeMesh('flip_thumb_tab', makeRoundedBox(0.020 * L.S, 0.014 * L.S, 0.012 * L.S, 0.0035 * L.S, 2, 2.4), matMetal);
        thumbTab.position.set(L.sgn * (L.rLens * 1.12), -0.008 * L.S, 0.004 * L.S);
        thumbTab.rotation.z = -L.sgn * 0.25;
        lensGroup.add(thumbTab);
    }

    // 4. Standard Socket & Analytical Colliders
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'face_wear' });

    addCollider({
        name: 'col_eyepatch_harness',
        type: 'box',
        parentNode: animGroup,
        center: [0, 0.008 * L.S, -L.headDepth * 0.44],
        halfExtents: [L.templeHalfW + 0.012 * L.S, 0.068 * L.S, L.headDepth * 0.56],
        layer: 'equipment'
    });

    addCollider({
        name: 'col_eyepatch_cup',
        type: 'box',
        parentNode: flipPivot,
        center: [0, -L.hingeY * 0.75, 0.012 * L.S],
        halfExtents: [L.cupW * 0.54, L.cupH * 0.54, 0.024 * L.S],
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