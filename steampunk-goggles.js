// Asset: steampunk_goggles | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Role: Articulated flip-up brass steampunk goggles with foldable leather temple arms, side pressure gauge & swing-out jeweler loupe
export const meta = {
    id: 'steampunk_goggles',
    name: 'Steampunk Brass Goggles',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'hinge_mechanism',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_face', 'flip_up_goggles', 'foldable_temples', 'articulated_loupe'],
    sceneTags: ['steampunk', 'goggles', 'eyewear', 'face_wear', 'brass', 'wearable'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'antique_brass', options: ['antique_brass', 'copper_aviator', 'aether_iron'] },
        fitClearance: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.2, step: 0.05 },
        lensDepth: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.35, step: 0.15 },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        hasJewelerLoupe: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Antique Brass Loupe', values: { colorway: 'antique_brass', fitClearance: 1.0, lensDepth: 1.0, openAmount: 0.0, hasJewelerLoupe: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Aviator', values: { colorway: 'copper_aviator', fitClearance: 0.9, lensDepth: 0.75, openAmount: 0.6, hasJewelerLoupe: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Artificer', values: { colorway: 'antique_brass', fitClearance: 1.2, lensDepth: 1.35, openAmount: 0.2, hasJewelerLoupe: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Aether Night Optics', values: { colorway: 'aether_iron', fitClearance: 1.05, lensDepth: 1.15, openAmount: 0.4, hasJewelerLoupe: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Copper Spyglass', values: { colorway: 'copper_aviator', fitClearance: 1.0, lensDepth: 1.2, openAmount: 0.0, hasJewelerLoupe: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['steampunk_top_hat', 'clockwork_backpack', 'brass_aether_pistol', 'artificer_leather_belt'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, strictLayout, lodSeg,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeBeveledExtrude, makeCogPoints, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal,
        inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['antique_brass', 'copper_aviator', 'aether_iron'], 'antique_brass');
    const fitClearance = clamp(options.fitClearance, 0.9, 1.2, 1.0);
    const lensDepth = clamp(options.lensDepth, 0.75, 1.35, 1.0);
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const hasJewelerLoupe = options.hasJewelerLoupe !== undefined ? Boolean(options.hasJewelerLoupe) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, fitClearance, lensDepth, openAmount, hasJewelerLoupe, nightMode, scale: S });

    const PALETTES = {
        antique_brass: { metal: '#D4A24C', trim: '#4A3C2E', leather: '#5A3A22', lining: '#7B2D38', glass: '#8FD3F4', glow: '#FF9E2C' },
        copper_aviator: { metal: '#C87544', trim: '#3D3530', leather: '#6E4726', lining: '#3B4F3E', glass: '#B6E3C6', glow: '#FFB84D' },
        aether_iron: { metal: '#5A6673', trim: '#2E333B', leather: '#3A312C', lining: '#2B3F5C', glass: '#6AD8FF', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.antique_brass;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('face_wear', { fitClearance, buildWidth: roleProfile.hostBuildWidth });

    const templeHalfW = Math.max(0.115 * S, (clr.templeHalfW || 0.135) * S);
    const templeLen = Math.max(0.16 * S, (clr.templeLen || 0.21) * S);
    const bridgeZ = Math.max(0.014 * S, (clr.bridgeZ || 0.018) * S);
    const cupLen = 0.056 * S * lensDepth;
    const rCupOuter = 0.044 * S;
    const rCupInner = 0.034 * S;
    const rLens = 0.035 * S;
    const rGauge = 0.017 * S;
    const rLoupe = 0.025 * S;
    const cupOffsetX = Math.min(templeHalfW * 0.56, 0.062 * S * fitClearance);
    const browHingeY = rCupOuter + 0.011 * S;
    const browHingeZ = bridgeZ + 0.010 * S;

    const L = strictLayout({
        S, fitClearance, lensDepth, openAmount, hasJewelerLoupe,
        templeHalfW, templeLen, bridgeZ, cupLen,
        rCupOuter, rCupInner, rLens, rGauge, rLoupe,
        cupOffsetX, browHingeY, browHingeZ,
        cupBackZ: 0.004 * S,
        cupFrontZ: 0.004 * S + cupLen,
        templeHingeZ: bridgeZ - 0.014 * S
    });

    const matBrass = makeMat('mat_goggle_brass', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, microKind: 'metal', weathering: 'subtle'
    });
    const matTrim = makeMat('mat_goggle_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.36, metalness: 0.50, hdrMetalness: 0.82, microKind: 'knurled_grip'
    });
    const matLeather = makeMat('mat_goggle_leather', 'primary_surface', {
        color: pal.leather, roughness: 0.76, metalness: 0.03, microKind: 'leather', weathering: 'subtle'
    });
    const matLining = makeMat('mat_goggle_lining', 'cloth_accent', {
        color: pal.lining, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGlass = makeMat('mat_goggle_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.14, transparent: true, opacity: 0.54,
        side: THREE.FrontSide, depthWrite: false
    });
    const matGlow = makeMat('mat_goggle_aether', 'emissive_core', {
        color: pal.glow, roughness: 0.14, metalness: 0.10,
        emissive: pal.glow, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: pal.glow, dayEmissiveIntensity: 0.22,
        nightEmissive: pal.glow, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matGaugeDial = makeCanvasDecal('mat_gauge_dial', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rad = w * 0.46;
        ctx.fillStyle = '#F5ECD7';
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#3B2F23';
        ctx.lineWidth = w * 0.04;
        ctx.stroke();
        for (let i = 0; i < 9; i++) {
            const a = -Math.PI * 1.2 + (i / 8) * Math.PI * 1.4;
            const r0 = rad * (i % 2 === 0 ? 0.66 : 0.76);
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
            ctx.lineTo(cx + Math.cos(a) * (rad * 0.88), cy + Math.sin(a) * (rad * 0.88));
            ctx.lineWidth = w * (i % 2 === 0 ? 0.024 : 0.014);
            ctx.strokeStyle = i >= 7 ? '#C93B4B' : '#2D241C';
            ctx.stroke();
        }
        ctx.strokeStyle = '#C93B4B';
        ctx.lineWidth = w * 0.032;
        ctx.beginPath();
        ctx.moveTo(cx - rad * 0.14, cy + rad * 0.08);
        ctx.lineTo(cx + rad * 0.52, cy - rad * 0.34);
        ctx.stroke();
        ctx.fillStyle = '#2D241C';
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.11, 0, Math.PI * 2);
        ctx.fill();
        ctx.font = `bold ${Math.round(w * 0.13)}px monospace`;
        ctx.textAlign = 'center';
        ctx.fillText('PSI', cx, cy + rad * 0.48, w * 0.45);
    }, { size: 256, clipCircle: true, roughness: 0.32, metalness: 0.04, nightEmissive: pal.glow, nightEmissiveIntensity: 0.45 });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.antique_brass;
        if (matByName.mat_goggle_brass) matByName.mat_goggle_brass.color.set(p.metal);
        if (matByName.mat_goggle_trim) matByName.mat_goggle_trim.color.set(p.trim);
        if (matByName.mat_goggle_leather) matByName.mat_goggle_leather.color.set(p.leather);
        if (matByName.mat_goggle_lining) matByName.mat_goggle_lining.color.set(p.lining);
        if (matByName.mat_goggle_glass) matByName.mat_goggle_glass.color.set(p.glass);
        if (matByName.mat_goggle_aether) {
            matByName.mat_goggle_aether.color.set(p.glow);
            setDayEmissive(matByName.mat_goggle_aether, p.glow, 0.22);
            setNightEmissive(matByName.mat_goggle_aether, p.glow, 1.45);
        }
        if (matByName.mat_gauge_dial) setNightEmissive(matByName.mat_gauge_dial, p.glow, 0.45);
    });

    // 1. Nose-bridge & Brow Chassis (Stationary Host Frame on animGroup)
    const browPts = [
        [-L.templeHalfW, 0.008 * S, L.templeHingeZ],
        [-L.templeHalfW * 0.72, L.browHingeY * 0.92, L.browHingeZ - 0.004 * S],
        [-L.cupOffsetX * 0.55, L.browHingeY, L.browHingeZ],
        [0, L.browHingeY + 0.004 * S, L.browHingeZ + 0.003 * S],
        [L.cupOffsetX * 0.55, L.browHingeY, L.browHingeZ],
        [L.templeHalfW * 0.72, L.browHingeY * 0.92, L.browHingeZ - 0.004 * S],
        [L.templeHalfW, 0.008 * S, L.templeHingeZ]
    ];
    const browBar = markNamedPart(makeMesh('brow_bar_chassis', makeTaperedTube(browPts, 0.009 * S, lodSeg(18, 10), 8, { profile: 'd_trim', aspect: 1.25 }), matBrass));
    animGroup.add(browBar);

    const noseArchPts = [
        [-L.cupOffsetX * 0.58, -0.012 * S, L.bridgeZ],
        [-L.cupOffsetX * 0.26, 0.014 * S, L.bridgeZ + 0.006 * S],
        [0, 0.020 * S, L.bridgeZ + 0.008 * S],
        [L.cupOffsetX * 0.26, 0.014 * S, L.bridgeZ + 0.006 * S],
        [L.cupOffsetX * 0.58, -0.012 * S, L.bridgeZ]
    ];
    const noseBridge = markNamedPart(makeMesh('nose_bridge_arch', makeTaperedTube(noseArchPts, 0.0075 * S, lodSeg(12, 8), 8, { profile: 'strap', aspect: 1.4 }), matLeather));
    animGroup.add(noseBridge);

    const noseClasp = makeMesh('nose_bridge_clasp', makeRoundedBox(0.022 * S, 0.016 * S, 0.016 * S, 0.004 * S, 2, 2.4), matBrass);
    noseClasp.position.set(0, 0.019 * S, L.bridgeZ + 0.010 * S);
    const noseScrew = makeMesh('nose_adjust_screw', new THREE.CylinderGeometry(0.005 * S, 0.005 * S, 0.014 * S, 8), matTrim);
    noseScrew.position.set(0, 0.030 * S, L.bridgeZ + 0.010 * S);
    const backBrowPad = makeMesh('back_brow_cushion', makeRoundedBox(L.cupOffsetX * 1.85, 0.018 * S, 0.014 * S, 0.006 * S, 2, 2.5), matLining);
    backBrowPad.position.set(0, L.browHingeY - 0.004 * S, L.browHingeZ - 0.010 * S);
    animGroup.add(noseClasp, noseScrew, backBrowPad);

    for (const [idx, sgn] of [1, -1].entries()) {
        const tag = idx === 0 ? 'l' : 'r';
        const lug = makeMesh(`temple_lug_${tag}`, makeRoundedBox(0.018 * S, 0.026 * S, 0.024 * S, 0.005 * S, 2, 2.4), matBrass);
        lug.position.set(sgn * L.templeHalfW, 0.004 * S, L.templeHingeZ);
        const knuckle = makeMesh(`brow_hinge_knuckle_${tag}`, makeRoundedBox(0.022 * S, 0.016 * S, 0.018 * S, 0.004 * S, 2, 2.4), matTrim);
        knuckle.position.set(sgn * L.cupOffsetX, L.browHingeY, L.browHingeZ);
        animGroup.add(lug, knuckle);
    }

    // 2. Flip-Up Goggle Barrel Assembly (frame_flip_pivot -> frame_flip_offset)
    const frameFlipPivot = markNamedPart(mountPivotAtLocal('frame_flip_pivot', animGroup, [0, L.browHingeY, L.browHingeZ], {
        role: 'visor_flip', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-95, 0] }, defaultOpenRatio: openAmount
    }));
    const flipAngleRad = -openAmount * (80 * Math.PI / 180);
    const frameFlipOffset = makeOffsetGroup(frameFlipPivot, 'frame_flip_offset', { rot: [flipAngleRad, 0, 0] });

    const cupLocalY = -L.browHingeY;
    const cupLocalBackZ = L.cupBackZ - L.browHingeZ;
    const cupLocalFrontZ = L.cupFrontZ - L.browHingeZ;

    const barrelProfile = [
        [0, 0],
        [L.rCupOuter * 1.06, 0],
        [L.rCupOuter * 1.08, L.cupLen * 0.14],
        [L.rCupOuter * 0.96, L.cupLen * 0.22],
        [L.rCupOuter * 0.96, L.cupLen * 0.56],
        [L.rCupOuter * 1.05, L.cupLen * 0.62],
        [L.rCupOuter * 1.05, L.cupLen * 0.74],
        [L.rCupOuter * 0.92, L.cupLen * 0.80],
        [L.rCupOuter * 0.98, L.cupLen * 0.92],
        [L.rCupOuter * 0.94, L.cupLen],
        [L.rCupInner, L.cupLen],
        [L.rCupInner, L.cupLen * 0.78],
        [0, L.cupLen * 0.74]
    ];
    const lensDomeProfile = [
        [0, 0],
        [L.rLens, 0],
        [L.rLens * 0.92, 0.007 * S],
        [L.rLens * 0.65, 0.013 * S],
        [L.rLens * 0.30, 0.0165 * S],
        [0, 0.0175 * S]
    ];
    const cushionProfile = [
        [0, 0],
        [L.rCupOuter * 1.02, 0],
        [L.rCupOuter * 1.12, 0.008 * S],
        [L.rCupOuter * 1.08, 0.018 * S],
        [L.rCupInner * 0.94, 0.018 * S],
        [0, 0.014 * S]
    ];

    let leftBarrelMesh = null;
    for (const [idx, sgn] of [1, -1].entries()) {
        const tag = idx === 0 ? 'l' : 'r';
        const cx = sgn * L.cupOffsetX;

        const barrel = markNamedPart(makeMesh(`eye_cup_barrel_${tag}`, makeLatheProfile(barrelProfile, lodSeg(22, 14)), matBrass));
        barrel.rotation.x = Math.PI * 0.5;
        barrel.position.set(cx, cupLocalY, cupLocalBackZ);
        frameFlipOffset.add(barrel);
        if (tag === 'l') leftBarrelMesh = barrel;

        const cushion = makeMesh(`eye_cushion_ring_${tag}`, makeLatheProfile(cushionProfile, lodSeg(18, 12)), matLeather);
        cushion.rotation.x = -Math.PI * 0.5;
        cushion.position.set(cx, cupLocalY, cupLocalBackZ + 0.006 * S);
        frameFlipOffset.add(cushion);

        const lens = markNamedPart(makeMesh(`lens_dome_${tag}`, makeLatheProfile(lensDomeProfile, lodSeg(18, 12)), matGlass, false));
        lens.rotation.x = Math.PI * 0.5;
        lens.position.set(cx, cupLocalY, cupLocalFrontZ - 0.008 * S);
        frameFlipOffset.add(lens);

        const reticle = makeMesh(`lens_reticle_ring_${tag}`, new THREE.TorusGeometry(L.rCupInner * 0.86, 0.0022 * S, 6, lodSeg(18, 12)), matGlow, false);
        reticle.position.set(cx, cupLocalY, cupLocalFrontZ - 0.011 * S);
        frameFlipOffset.add(reticle);

        const hingeArm = makeStrutBetween(`cup_hinge_arm_${tag}`, [cx, cupLocalY + L.rCupOuter * 0.84, cupLocalBackZ + L.cupLen * 0.24], [cx, 0, 0], 0.007 * S, matTrim, { embed: 0.008 * S, parent: frameFlipOffset });
        void hingeArm;

        for (const [vIdx, vy] of [1, -1].entries()) {
            const vTag = vIdx === 0 ? 'top' : 'bot';
            const vent = makeMesh(`vent_cap_${vTag}_${tag}`, makeRoundedBox(0.016 * S, 0.012 * S, 0.018 * S, 0.004 * S, 2, 2.4), matTrim);
            vent.position.set(cx, cupLocalY + vy * (L.rCupOuter * 0.98), cupLocalBackZ + L.cupLen * 0.44);
            frameFlipOffset.add(vent);
        }

        for (let rIdx = 0; rIdx < 4; rIdx++) {
            const ang = Math.PI * 0.25 + rIdx * Math.PI * 0.5;
            const rivet = makeMesh(`bezel_rivet_${tag}_${rIdx + 1}`, new THREE.CylinderGeometry(0.0032 * S, 0.0036 * S, 0.006 * S, 6), matTrim);
            rivet.rotation.x = Math.PI * 0.5;
            rivet.position.set(cx + Math.cos(ang) * L.rCupOuter * 0.92, cupLocalY + Math.sin(ang) * L.rCupOuter * 0.92, cupLocalFrontZ + 0.001 * S);
            frameFlipOffset.add(rivet);
        }
    }

    makeStrutBetween('bridge_strut_upper', [-L.cupOffsetX + L.rCupOuter * 0.85, cupLocalY + 0.014 * S, cupLocalBackZ + L.cupLen * 0.55], [L.cupOffsetX - L.rCupOuter * 0.85, cupLocalY + 0.014 * S, cupLocalBackZ + L.cupLen * 0.55], 0.0055 * S, matBrass, { embed: 0.010 * S, parent: frameFlipOffset });
    makeStrutBetween('bridge_strut_lower', [-L.cupOffsetX + L.rCupOuter * 0.85, cupLocalY - 0.010 * S, cupLocalBackZ + L.cupLen * 0.55], [L.cupOffsetX - L.rCupOuter * 0.85, cupLocalY - 0.010 * S, cupLocalBackZ + L.cupLen * 0.55], 0.0048 * S, matTrim, { embed: 0.010 * S, parent: frameFlipOffset });

    // 3. Asymmetric Left-Side Micro Pressure Gauge & Copper Conduit (on frameFlipOffset)
    const gaugeProfile = [
        [0, 0],
        [L.rGauge * 0.86, 0],
        [L.rGauge * 1.04, 0.005 * S],
        [L.rGauge * 1.04, 0.014 * S],
        [L.rGauge * 0.96, 0.017 * S],
        [0, 0.017 * S]
    ];
    const gaugeDrum = markNamedPart(makeMesh('side_gauge_housing', makeLatheProfile(gaugeProfile, lodSeg(16, 10)), matBrass));
    gaugeDrum.rotation.z = -Math.PI * 0.5;
    gaugeDrum.position.set(L.cupOffsetX + L.rCupOuter * 0.88, cupLocalY + 0.002 * S, cupLocalBackZ + L.cupLen * 0.48);
    frameFlipOffset.add(gaugeDrum);

    mountSurfaceDecal('side_gauge_dial', gaugeDrum, matGaugeDial, [L.rGauge * 1.72, L.rGauge * 1.72], {
        face: '+x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: frameFlipOffset
    });

    const pipePts = [
        [L.cupOffsetX + L.rCupOuter * 0.96, cupLocalY + L.rGauge * 0.72, cupLocalBackZ + L.cupLen * 0.48],
        [L.cupOffsetX + L.rCupOuter * 0.92, cupLocalY + L.rCupOuter * 0.86, cupLocalBackZ + L.cupLen * 0.48],
        [L.cupOffsetX + 0.006 * S, cupLocalY + L.rCupOuter * 1.02, cupLocalBackZ + L.cupLen * 0.44]
    ];
    frameFlipOffset.add(makeMesh('side_copper_pipe', makeTaperedTube(pipePts, 0.0042 * S, 10, 8), matTrim));
    const gaugeGem = makeMesh('side_indicator_gem', new THREE.SphereGeometry(0.0048 * S, 8, 8), matGlow, false);
    gaugeGem.position.set(L.cupOffsetX + L.rCupOuter * 1.02, cupLocalY + L.rGauge * 0.95, cupLocalBackZ + L.cupLen * 0.48);
    frameFlipOffset.add(gaugeGem);
    void leftBarrelMesh;

    // 4. Asymmetric Right-Side Articulated Jeweler's Loupe (hasJewelerLoupe structure knob)
    if (hasJewelerLoupe) {
        const loupePivot = markNamedPart(mountPivotAtLocal('loupe_pivot', frameFlipOffset, [-L.cupOffsetX - L.rCupOuter * 0.92, cupLocalY, cupLocalFrontZ + 0.004 * S], {
            role: 'loupe_swing', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-110, 0] }, defaultOpenRatio: openAmount
        }));
        const loupeOffset = makeOffsetGroup(loupePivot, 'loupe_offset', { rot: [0, 0, -openAmount * (90 * Math.PI / 180)] });

        const loupeArm = makeMesh('loupe_swing_arm', makeRoundedBox(L.rCupOuter * 0.96, 0.012 * S, 0.009 * S, 0.003 * S, 2, 2.4), matBrass);
        loupeArm.position.set(L.rCupOuter * 0.46, 0, 0.004 * S);
        loupeOffset.add(loupeArm);

        const loupeBarrelProfile = [
            [0, 0],
            [L.rLoupe * 1.06, 0],
            [L.rLoupe * 1.06, 0.018 * S],
            [L.rLoupe * 0.94, 0.024 * S],
            [L.rLoupe * 0.78, 0.024 * S],
            [L.rLoupe * 0.78, 0.014 * S],
            [0, 0.012 * S]
        ];
        const loupeBarrel = markNamedPart(makeMesh('loupe_barrel', makeLatheProfile(loupeBarrelProfile, lodSeg(16, 10)), matBrass));
        loupeBarrel.rotation.x = Math.PI * 0.5;
        loupeBarrel.position.set(L.rCupOuter * 0.92, 0, 0.008 * S);
        loupeOffset.add(loupeBarrel);

        const loupeLensProfile = [
            [0, 0],
            [L.rLoupe * 0.78, 0],
            [L.rLoupe * 0.62, 0.007 * S],
            [0, 0.011 * S]
        ];
        const loupeLens = makeMesh('loupe_lens', makeLatheProfile(loupeLensProfile, lodSeg(14, 10)), matGlass, false);
        loupeLens.rotation.x = Math.PI * 0.5;
        loupeLens.position.set(L.rCupOuter * 0.92, 0, 0.022 * S);
        loupeOffset.add(loupeLens);

        const cogGeo = makeBeveledExtrude(makeCogPoints(10, 0.013 * S, 0.009 * S, 0.45), 0.006 * S, 0.0012 * S, { axis: 'z', bevelSegments: 1 });
        const loupeCog = makeMesh('loupe_knuckle_cog', cogGeo, matTrim);
        loupeCog.position.set(0, 0, 0.005 * S);
        loupeOffset.add(loupeCog);
    }

    // 5. Foldable Articulated Temple Arms / Straps (temple_l_pivot +X, temple_r_pivot -X)
    let templeLPivot = null;
    let templeRPivot = null;
    for (const [idx, sgn] of [1, -1].entries()) {
        const tag = idx === 0 ? 'l' : 'r';
        const tPivot = markNamedPart(mountPivotAtLocal(`temple_${tag}_pivot`, animGroup, [sgn * L.templeHalfW, 0.004 * S, L.templeHingeZ], {
            role: `temple_fold_${tag}`, kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: idx === 0 ? [0, 90] : [-90, 0] }
        }));
        if (idx === 0) templeLPivot = tPivot;
        else templeRPivot = tPivot;

        const armPts = [
            [0, 0, 0.004 * S],
            [sgn * 0.006 * S, 0.004 * S, -L.templeLen * 0.32],
            [sgn * 0.004 * S, 0.002 * S, -L.templeLen * 0.72],
            [-sgn * 0.012 * S, -0.024 * S, -L.templeLen * 0.96],
            [-sgn * 0.022 * S, -0.044 * S, -L.templeLen]
        ];
        const strapArm = makeMesh(`temple_arm_leather_${tag}`, makeTaperedTube(armPts, 0.0095 * S, lodSeg(14, 10), 8, { profile: 'strap', aspect: 1.75 }), matLeather);
        const hingePlate = makeMesh(`temple_hinge_plate_${tag}`, makeRoundedBox(0.009 * S, 0.022 * S, 0.032 * S, 0.003 * S, 2, 2.4), matBrass);
        hingePlate.position.set(sgn * 0.004 * S, 0.002 * S, -0.014 * S);
        const buckle = makeMesh(`temple_buckle_slide_${tag}`, makeRoundedBox(0.014 * S, 0.026 * S, 0.022 * S, 0.004 * S, 2, 2.4), matBrass);
        buckle.position.set(sgn * 0.006 * S, 0.003 * S, -L.templeLen * 0.44);
        const earPad = makeMesh(`temple_ear_tip_${tag}`, makeRoundedBox(0.014 * S, 0.022 * S, 0.030 * S, 0.006 * S, 2, 2.5), matLining);
        earPad.position.set(-sgn * 0.014 * S, -0.028 * S, -L.templeLen * 0.94);
        tPivot.add(strapArm, hingePlate, buckle, earPad);
    }

    // 6. Standard Socket & Analytical Colliders
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'face_wear' });
    addCollider({
        name: 'col_goggle_frame', type: 'box', parentNode: frameFlipPivot,
        center: [0, cupLocalY, (cupLocalBackZ + cupLocalFrontZ) * 0.5],
        halfExtents: [L.cupOffsetX + L.rCupOuter * 1.15, L.rCupOuter * 1.15, L.cupLen * 0.65], layer: 'equipment'
    });
    addCollider({
        name: 'col_temple_l', type: 'box', parentNode: templeLPivot,
        center: [0, -0.010 * S, -L.templeLen * 0.5],
        halfExtents: [0.018 * S, 0.026 * S, L.templeLen * 0.52], layer: 'equipment'
    });
    addCollider({
        name: 'col_temple_r', type: 'box', parentNode: templeRPivot,
        center: [0, -0.010 * S, -L.templeLen * 0.5],
        halfExtents: [0.018 * S, 0.026 * S, L.templeLen * 0.52], layer: 'equipment'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked',
        rigMetrics: {}
    });
}