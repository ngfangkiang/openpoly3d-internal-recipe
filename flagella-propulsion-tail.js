// Asset: flagella_propulsion_tail | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Rig: aquatic_flyer | Pivot: attach-point (locked, z=0 back-mount, -X=L / +X=R)
// Basal rotary motor hub + 4-bone skinned helical flagella tail + articulated lateral cilia fins

export const meta = {
    id: 'flagella_propulsion_tail',
    name: 'Flagella Propulsion Tail',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'aquatic_flyer',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.68, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_back', 'aquatic_propulsion', 'articulated_tail'],
    sceneTags: ['wearable', 'back_mount', 'tail', 'aquatic', 'biotech', 'flagella', 'propulsion'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'abyssal_bio', options: ['abyssal_bio', 'coral_reef', 'cyber_nautilus'] },
        strapMode: { type: 'select', group: 'structure', default: 'tucked', options: ['tucked', 'worn'] },
        hasLateralCilia: { type: 'boolean', group: 'structure', default: true },
        tailLengthRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.3, step: 0.1 },
        foldAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Abyssal Bio-Drive',
            values: { colorway: 'abyssal_bio', strapMode: 'tucked', hasLateralCilia: true, tailLengthRatio: 1.0, foldAmount: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Whip Folded',
            values: { colorway: 'abyssal_bio', strapMode: 'tucked', hasLateralCilia: false, tailLengthRatio: 0.8, foldAmount: 0.8, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Cyber Nautilus',
            values: { colorway: 'cyber_nautilus', strapMode: 'worn', hasLateralCilia: true, tailLengthRatio: 1.3, foldAmount: 0.0, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Bioluminescent Surge',
            values: { colorway: 'abyssal_bio', strapMode: 'worn', hasLateralCilia: true, tailLengthRatio: 1.1, foldAmount: 0.2, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Coral Reef Glide',
            values: { colorway: 'coral_reef', strapMode: 'tucked', hasLateralCilia: true, tailLengthRatio: 1.2, foldAmount: 0.4, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['abyssal_diving_helm', 'bioluminescent_gill_pack', 'nautilus_hydro_glider', 'deep_sea_scout'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, strictLayout,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset, makeOffsetGroup,
        makeRoundedBox, makeLatheProfile, makeBeveledExtrude, makeTaperedTube, makeSkinnedTube,
        makeCanvasDecal, mountSurfaceDecal, makeTorsoConformedStrap,
        inferEquipmentRoleProfile, evalWearableClearance,
        registerJoint, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['abyssal_bio', 'coral_reef', 'cyber_nautilus'], 'abyssal_bio');
    const strapMode = pick(options.strapMode, ['tucked', 'worn'], 'tucked');
    const hasLateralCilia = options.hasLateralCilia !== undefined ? Boolean(options.hasLateralCilia) : true;
    const tailLengthRatio = clamp(options.tailLengthRatio, 0.8, 1.3, 1.0);
    const foldAmount = clamp(options.foldAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, strapMode, hasLateralCilia, tailLengthRatio, foldAmount, nightMode, scale: S });

    const PALETTES = {
        abyssal_bio: {
            skin: '#1F6E7A',
            membrane: '#48C9B0',
            chitin: '#25323E',
            hardware: '#D4A24C',
            strap: '#3D4854',
            glass: '#8FD3F4',
            core: '#00E5FF'
        },
        coral_reef: {
            skin: '#D95D52',
            membrane: '#FFAD73',
            chitin: '#4A3138',
            hardware: '#E0B764',
            strap: '#5A3A22',
            glass: '#B8F2E6',
            core: '#FF9E2C'
        },
        cyber_nautilus: {
            skin: '#3A5BA0',
            membrane: '#7AD7F0',
            chitin: '#2B313B',
            hardware: '#B8C4D0',
            strap: '#363D47',
            glass: '#A4E8FF',
            core: '#FF3B6B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.abyssal_bio;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('backpack', {
        fitClearance: 1.0,
        buildWidth: roleProfile.hostBuildWidth,
        pauldronsTier: roleProfile.recommendedPauldronsTier
    });

    const L = strictLayout({
        S,
        padW: 0.21 * S,
        padH: 0.25 * S,
        padD: 0.036 * S,
        hubZ: Math.max(0.048 * S, (clr.backClearZ || 0.042) * S),
        statorLen: 0.125 * S,
        rStatorBase: 0.088 * S,
        rStatorMid: 0.072 * S,
        rStatorTip: 0.052 * S,
        rotorZ: 0.095 * S,
        tailRootZ: 0.155 * S,
        tailLen: 0.92 * S * tailLengthRatio,
        rTailBase: 0.044 * S,
        rTailTip: 0.010 * S,
        finMountX: 0.082 * S,
        finMountZ: 0.068 * S,
        finLen: 0.30 * S * (0.85 + 0.15 * tailLengthRatio),
        finChord: 0.11 * S,
        gaugeX: 0.118 * S,
        gaugeY: 0.078 * S,
        gaugeZ: 0.042 * S,
        rGauge: 0.034 * S
    });

    const matBioSkin = makeMat('mat_bio_skin', 'organic_skin', {
        color: pal.skin, roughness: 0.42, metalness: 0.05, microKind: 'scales', aoMode: 'warm'
    });
    const matMembrane = makeMat('mat_membrane', 'cloth_accent', {
        color: pal.membrane, roughness: 0.34, metalness: 0.06, side: THREE.DoubleSide, microKind: 'cloth_fold'
    });
    const matChitin = makeMat('mat_chitin_trim', 'secondary_trim', {
        color: pal.chitin, roughness: 0.78, metalness: 0.04, microKind: 'rubber'
    });
    const matHardware = makeMat('mat_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matStrap = makeMat('mat_strap', 'secondary_trim', {
        color: pal.strap, roughness: 0.74, metalness: 0.03, microKind: 'leather'
    });
    const matGlass = makeMat('mat_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
    });
    const matCore = makeMat('mat_core', 'emissive_core', {
        color: pal.core, roughness: 0.14, metalness: 0.08,
        emissive: pal.core, emissiveIntensity: nightMode ? 1.5 : 0.28,
        dayEmissive: pal.core, dayEmissiveIntensity: 0.28,
        nightEmissive: pal.core, nightEmissiveIntensity: 1.5,
        nightUseAccent: true
    });

    const matGaugeDecal = makeCanvasDecal('mat_gauge_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.46;
        ctx.fillStyle = '#13222B';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = '#48C9B0';
        ctx.lineWidth = w * 0.035;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.84, Math.PI * 0.75, Math.PI * 2.1);
        ctx.stroke();

        ctx.strokeStyle = '#FF9E2C';
        ctx.lineWidth = w * 0.035;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.84, Math.PI * 2.1, Math.PI * 2.35);
        ctx.stroke();

        for (let i = 0; i <= 8; i++) {
            const ang = Math.PI * 0.75 + (i / 8) * Math.PI * 1.5;
            const r0 = r * 0.64;
            const r1 = r * 0.78;
            ctx.strokeStyle = '#EAF6FA';
            ctx.lineWidth = w * 0.018;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(ang) * r0, cy + Math.sin(ang) * r0);
            ctx.lineTo(cx + Math.cos(ang) * r1, cy + Math.sin(ang) * r1);
            ctx.stroke();
        }

        ctx.strokeStyle = '#FF5252';
        ctx.lineWidth = w * 0.028;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + r * 0.55, cy - r * 0.35);
        ctx.stroke();

        ctx.fillStyle = '#D4A24C';
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.12, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#B8F2E6';
        ctx.font = `bold ${Math.round(w * 0.11)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.fillText('RPM', cx, cy + r * 0.56, w * 0.48);
    }, {
        size: 256, clipCircle: true, roughness: 0.22, metalness: 0.05,
        dayEmissive: pal.core, dayEmissiveIntensity: 0.08,
        nightEmissive: pal.core, nightEmissiveIntensity: 0.75,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.abyssal_bio;
        if (matByName.mat_bio_skin) matByName.mat_bio_skin.color.set(p.skin);
        if (matByName.mat_membrane) matByName.mat_membrane.color.set(p.membrane);
        if (matByName.mat_chitin_trim) matByName.mat_chitin_trim.color.set(p.chitin);
        if (matByName.mat_hardware) matByName.mat_hardware.color.set(p.hardware);
        if (matByName.mat_strap) matByName.mat_strap.color.set(p.strap);
        if (matByName.mat_glass) matByName.mat_glass.color.set(p.glass);
        if (matByName.mat_core) {
            matByName.mat_core.color.set(p.core);
            setDayEmissive(matByName.mat_core, p.core, 0.28);
            setNightEmissive(matByName.mat_core, p.core, 1.5);
        }
        if (matByName.mat_gauge_decal) {
            setDayEmissive(matByName.mat_gauge_decal, p.core, 0.08);
            setNightEmissive(matByName.mat_gauge_decal, p.core, 0.75);
        }
    });

    // 1. Back-Mount Carapace Harness Plate (z = 0 faces -Z wearer back; outer face +Z)
    const mountPad = markNamedPart(makeMesh(
        'harness_mount_pad',
        makeRoundedBox(L.padW, L.padH, L.padD, 0.014 * S, 2, 2.4, 0.92),
        matChitin
    ));
    mountPad.position.set(0, 0, L.padD * 0.5);
    animGroup.add(mountPad);

    const spinePlate = markNamedPart(makeMesh(
        'harness_spine_plate',
        makeRoundedBox(L.padW * 0.74, L.padH * 0.88, 0.028 * S, 0.011 * S, 2, 2.5, 0.86),
        matBioSkin
    ));
    spinePlate.position.set(0, 0.006 * S, L.padD + 0.008 * S);
    animGroup.add(spinePlate);

    for (const [idx, yDir] of [1, -1].entries()) {
        const clampBar = makeMesh(
            `harness_clamp_${idx === 0 ? 'top' : 'bot'}`,
            makeRoundedBox(0.115 * S, 0.036 * S, 0.030 * S, 0.010 * S, 2, 2.4),
            matHardware
        );
        clampBar.position.set(0, yDir * (L.padH * 0.44), L.padD * 0.82);
        animGroup.add(clampBar);
    }

    const boltCoords = [
        [-0.072 * S, 0.082 * S],
        [0.072 * S, 0.082 * S],
        [-0.068 * S, -0.082 * S],
        [0.068 * S, -0.082 * S]
    ];
    for (const [i, [bx, by]] of boltCoords.entries()) {
        const bolt = makeMesh(
            `harness_bolt_${i + 1}`,
            makeLatheProfile([[0, 0], [0.013 * S, 0], [0.013 * S, 0.008 * S], [0.009 * S, 0.013 * S], [0, 0.013 * S]], 8),
            matHardware
        );
        bolt.rotation.x = Math.PI * 0.5;
        bolt.position.set(bx, by, L.padD * 0.92);
        animGroup.add(bolt);
    }

    // Asymmetric Narrative Accent: Right-Flank Proton-Pump Pressure Gauge & Braided Siphon Hose
    const gaugeBody = markNamedPart(makeMesh(
        'pressure_gauge_housing',
        makeLatheProfile([
            [0, 0],
            [L.rGauge * 0.88, 0],
            [L.rGauge, 0.006 * S],
            [L.rGauge, 0.026 * S],
            [L.rGauge * 0.90, 0.032 * S],
            [0, 0.032 * S]
        ], 14),
        matHardware
    ));
    gaugeBody.rotation.x = Math.PI * 0.5;
    gaugeBody.position.set(L.gaugeX, L.gaugeY, L.gaugeZ - 0.012 * S);
    animGroup.add(gaugeBody);

    const gaugeBracket = makeMesh(
        'pressure_gauge_bracket',
        makeRoundedBox(0.056 * S, 0.032 * S, 0.026 * S, 0.007 * S, 2, 2.3),
        matChitin
    );
    gaugeBracket.position.set(L.gaugeX - 0.036 * S, L.gaugeY - 0.008 * S, L.gaugeZ - 0.004 * S);
    animGroup.add(gaugeBracket);

    mountSurfaceDecal('pressure_gauge_dial', gaugeBody, matGaugeDecal, [L.rGauge * 1.56, L.rGauge * 1.56], {
        face: '+y',
        shape: 'circle',
        surfaceOffset: 0.0045 * S,
        conformToSurface: false
    });

    const siphonHose = makeMesh(
        'proton_siphon_hose',
        makeTaperedTube([
            [L.gaugeX - 0.006 * S, L.gaugeY - L.rGauge * 0.72, L.gaugeZ + 0.004 * S],
            [L.gaugeX + 0.018 * S, L.gaugeY - 0.068 * S, L.gaugeZ + 0.038 * S],
            [0.066 * S, -0.020 * S, L.hubZ + 0.048 * S],
            [0.042 * S, -0.012 * S, L.hubZ + 0.032 * S]
        ], [0.009 * S, 0.008 * S, 0.008 * S, 0.010 * S], 14, 8),
        matChitin
    );
    animGroup.add(siphonHose);

    // Optional Torso-Conformed Harness Straps when strapMode === 'worn'
    if (strapMode === 'worn') {
        for (const [sideIdx, side] of ['l', 'r'].entries()) {
            const sgn = side === 'l' ? -1 : 1;
            const startAnchor = [sgn * 0.072 * S, 0.095 * S, 0.018 * S];
            const endAnchor = [sgn * 0.078 * S, -0.095 * S, 0.018 * S];
            const strapGeo = makeTorsoConformedStrap(clr, startAnchor, endAnchor, {
                mode: 'over_shoulder',
                strapWidth: 0.034 * S,
                strapThick: 0.011 * S,
                clearance: 0.014 * S
            });
            const strapMesh = markNamedPart(makeMesh(`harness_strap_${side}`, strapGeo, matStrap));
            strapMesh.position.set(startAnchor[0], startAnchor[1], startAnchor[2]);
            animGroup.add(strapMesh);

            const buckle = makeMesh(
                `harness_strap_buckle_${sideIdx + 1}`,
                makeRoundedBox(0.042 * S, 0.028 * S, 0.018 * S, 0.006 * S, 2, 2.4),
                matHardware
            );
            buckle.position.set(sgn * 0.072 * S, 0.096 * S, 0.028 * S);
            animGroup.add(buckle);
        }
    }

    // 2. Basal-Body Rotary Motor Hub (makeBonePivot for unified skeleton with skinned tail)
    const basalHub = markNamedPart(makeBonePivot('basal_hub_pivot', animGroup, [0, 0, L.hubZ], {
        role: 'motor_hub',
        kind: 'skinned_bone',
        order: 'YXZ',
        axes: ['x', 'y'],
        limitsDeg: { x: [-8, 12], y: [-12, 12] }
    }));

    const statorBell = markNamedPart(makeMesh(
        'basal_stator_bell',
        makeLatheProfile([
            [0, -0.016 * S],
            [L.rStatorBase, -0.016 * S],
            [L.rStatorBase * 1.04, 0.012 * S],
            [L.rStatorBase * 0.92, 0.036 * S],
            [L.rStatorMid, 0.068 * S],
            [L.rStatorTip * 1.08, 0.096 * S],
            [L.rStatorTip, L.statorLen],
            [0, L.statorLen]
        ], 18),
        matBioSkin
    ));
    statorBell.rotation.x = Math.PI * 0.5;
    basalHub.add(statorBell);

    for (const [rIdx, [zRing, rRing]] of [[0.022 * S, L.rStatorBase * 1.05], [0.072 * S, L.rStatorMid * 1.08]].entries()) {
        const ring = makeMesh(
            `basal_motor_ring_${rIdx + 1}`,
            makeLatheProfile([
                [rRing * 0.84, -0.010 * S],
                [rRing, -0.008 * S],
                [rRing, 0.008 * S],
                [rRing * 0.84, 0.010 * S],
                [rRing * 0.84, -0.010 * S]
            ], 18),
            matHardware
        );
        ring.rotation.x = Math.PI * 0.5;
        ring.position.set(0, 0, zRing);
        basalHub.add(ring);
    }

    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2 + Math.PI / 6;
        const stud = makeMesh(
            `stator_torque_stud_${i + 1}`,
            makeRoundedBox(0.024 * S, 0.024 * S, 0.058 * S, 0.007 * S, 2, 2.4),
            matChitin
        );
        stud.position.set(Math.cos(ang) * L.rStatorBase * 0.92, Math.sin(ang) * L.rStatorBase * 0.92, 0.034 * S);
        stud.rotation.z = ang;
        basalHub.add(stud);
    }

    // Proton-Pump Rotary Core (standard energy_core node)
    const corePivot = markNamedPart(makeBonePivot('core_pivot', basalHub, [0, 0, L.rotorZ], {
        role: 'energy_core',
        kind: 'skinned_bone',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 42, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    const rotorRing = makeMesh(
        'proton_rotor_ring',
        makeLatheProfile([
            [0.032 * S, -0.012 * S],
            [0.062 * S, -0.010 * S],
            [0.066 * S, 0.0],
            [0.062 * S, 0.010 * S],
            [0.032 * S, 0.012 * S],
            [0.032 * S, -0.012 * S]
        ], 16),
        matHardware
    );
    rotorRing.rotation.x = Math.PI * 0.5;
    corePivot.add(rotorRing);

    for (let i = 0; i < 4; i++) {
        const ang = (i / 4) * Math.PI * 2;
        const vane = makeMesh(
            `rotor_turbine_vane_${i + 1}`,
            makeRoundedBox(0.034 * S, 0.012 * S, 0.022 * S, 0.004 * S, 2, 2.3),
            matHardware
        );
        vane.position.set(Math.cos(ang) * 0.058 * S, Math.sin(ang) * 0.058 * S, 0.004 * S);
        vane.rotation.z = ang + 0.35;
        vane.rotation.x = 0.25;
        corePivot.add(vane);
    }

    const coreOrb = markNamedPart(makeMesh(
        'core_bio_orb',
        makeLatheProfile([
            [0, -0.020 * S],
            [0.034 * S, -0.014 * S],
            [0.044 * S, 0.0],
            [0.036 * S, 0.018 * S],
            [0, 0.024 * S]
        ], 14),
        matCore,
        false
    ));
    coreOrb.rotation.x = Math.PI * 0.5;
    corePivot.add(coreOrb);

    const glassDome = makeMesh(
        'core_hydro_dome',
        makeLatheProfile([
            [0.046 * S, -0.012 * S],
            [0.056 * S, 0.0],
            [0.050 * S, 0.020 * S],
            [0.032 * S, 0.034 * S],
            [0, 0.038 * S]
        ], 14),
        matGlass,
        false
    );
    glassDome.rotation.x = Math.PI * 0.5;
    corePivot.add(glassDome);

    // Flexible Hook Coupler bridging rotor into flagella root
    const hookCoupler = makeMesh(
        'flagella_hook_coupler',
        makeLatheProfile([
            [0, 0],
            [0.048 * S, 0],
            [0.052 * S, 0.016 * S],
            [0.044 * S, 0.036 * S],
            [0.040 * S, 0.054 * S],
            [0, 0.054 * S]
        ], 14),
        matChitin
    );
    hookCoupler.rotation.x = Math.PI * 0.5;
    hookCoupler.position.set(0, 0, L.statorLen - 0.012 * S);
    basalHub.add(hookCoupler);

    // 3. 4-Bone Skinned Helical Flagella Propulsion Tail
    const tailPivot = markNamedPart(makeBonePivot('tail_pivot', basalHub, [0, 0, L.tailRootZ], {
        role: 'tail_root',
        kind: 'skinned_bone',
        order: 'YXZ',
        axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-12, 35], y: [-45, 45], z: [-35, 35] }
    }));

    const tailFoldOffset = makeBoneOffset(tailPivot, 'tail_fold_offset', [foldAmount * 0.24, 0, 0], [0, 0, 0], { isPreview: true });

    const tailPts = [];
    const tailRadii = [];
    const ribbonPts = [];
    const ribbonRadii = [];
    const sampleCount = 9;
    const waveScale = 1.0 - foldAmount * 0.22;

    for (let i = 0; i < sampleCount; i++) {
        const u = i / (sampleCount - 1);
        const z = -0.024 * S + u * (L.tailLen + 0.024 * S);
        const env = Math.sin(u * Math.PI);
        const x = Math.sin(u * Math.PI * 2.15) * 0.095 * S * env * waveScale;
        const y = -0.055 * S * u * u + Math.cos(u * Math.PI * 2.15 - 0.4) * 0.052 * S * env * waveScale;
        const r = L.rTailBase * Math.pow(1 - u, 0.72) + L.rTailTip * u;
        tailPts.push([x, y, z]);
        tailRadii.push(r);

        const helixAng = u * Math.PI * 3.0;
        const finOffset = r * 0.72;
        ribbonPts.push([
            x + Math.sin(helixAng) * finOffset,
            y + Math.cos(helixAng) * finOffset,
            z
        ]);
        ribbonRadii.push((0.020 + 0.036 * Math.sin(u * Math.PI * 0.92)) * S);
    }

    const tailRig = makeSkinnedTube('flagella_filament', tailPts, tailRadii, matBioSkin, {
        boneCount: 4,
        bonePrefix: 'tail',
        parent: tailFoldOffset,
        pinRoot: true,
        tubularSeg: 28,
        radialSeg: 10
    });
    markNamedPart(tailRig.mesh);

    for (let i = 0; i < tailRig.bones.length; i++) {
        const bone = tailRig.bones[i];
        registerJoint(bone, {
            role: 'tail_chain',
            kind: 'skinned_bone',
            order: 'YXZ',
            axes: ['x', 'y', 'z'],
            limitsDeg: { x: [-15 - i * 4, 28 + i * 6], y: [-35 - i * 8, 35 + i * 8], z: [-25, 25] }
        });
    }

    const ribbonRig = makeSkinnedTube('flagella_fin_ribbon', ribbonPts, ribbonRadii, matMembrane, {
        boneCount: 4,
        bonePrefix: 'ribbon',
        parent: tailFoldOffset,
        pinRoot: true,
        profile: 'ribbon',
        aspect: 2.6,
        normalHint: [0, 1, 0],
        tubularSeg: 28,
        radialSeg: 6
    });
    ribbonRig.mesh.receiveShadow = false;
    markNamedPart(ribbonRig.mesh);

    // Segmented Bioluminescent Spine Collar Bands on tail bones 1..3
    for (let i = 1; i < tailRig.bones.length; i++) {
        const bone = tailRig.bones[i];
        const frac = i / tailRig.bones.length;
        const rBand = (L.rTailBase * (1 - frac * 0.65)) * 1.18;
        const band = makeMesh(
            `tail_spine_collar_${i}`,
            makeLatheProfile([
                [rBand * 0.72, -0.011 * S],
                [rBand, -0.008 * S],
                [rBand * 1.05, 0],
                [rBand, 0.008 * S],
                [rBand * 0.72, 0.011 * S],
                [rBand * 0.72, -0.011 * S]
            ], 12),
            matHardware
        );
        band.rotation.x = Math.PI * 0.5;
        bone.add(band);

        const glowNode = makeMesh(
            `tail_bio_node_${i}`,
            makeLatheProfile([
                [0, -0.009 * S],
                [rBand * 0.44, 0],
                [0, 0.012 * S]
            ], 10),
            matCore,
            false
        );
        glowNode.position.set(0, rBand * 0.88, 0);
        bone.add(glowNode);
    }

    // Caudal Propulsion Whip Tip Bulb & Hydro-Fin on tipBone
    const tipBulb = markNamedPart(makeMesh(
        'tail_tip_bulb',
        makeLatheProfile([
            [0, -0.018 * S],
            [0.016 * S, -0.010 * S],
            [0.022 * S, 0.012 * S],
            [0.014 * S, 0.044 * S],
            [0, 0.068 * S]
        ], 12),
        matCore,
        false
    ));
    tipBulb.rotation.x = Math.PI * 0.5;
    tipBulb.position.set(tailRig.tipLocalPos[0], tailRig.tipLocalPos[1], tailRig.tipLocalPos[2]);
    tailRig.tipBone.add(tipBulb);

    const tipFinGeo = makeBeveledExtrude([
        [-0.012 * S, 0],
        [0.012 * S, 0],
        [0.044 * S, 0.042 * S],
        [0.024 * S, 0.088 * S],
        [0, 0.105 * S],
        [-0.024 * S, 0.088 * S],
        [-0.044 * S, 0.042 * S]
    ], 0.008 * S, 0.003 * S, { axis: 'y', cornerRadius: 0.006 * S, bevelSegments: 2 });
    const tipFin = makeMesh('tail_tip_fin', tipFinGeo, matMembrane);
    tipFin.rotation.x = Math.PI * 0.5;
    tipFin.position.set(tailRig.tipLocalPos[0], tailRig.tipLocalPos[1], tailRig.tipLocalPos[2] - 0.010 * S);
    tailRig.tipBone.add(tipFin);

    addSocket('thruster_fx', tailRig.tipBone, [
        tailRig.tipLocalPos[0],
        tailRig.tipLocalPos[1],
        tailRig.tipLocalPos[2] + 0.072 * S
    ], [0, 0, 0], { accepts: ['vfx_thruster', 'vfx_trail'] });

    // 4. Articulated Lateral Stabilizing Cilia Fins (Back-Mount Handedness: -X = Left, +X = Right)
    if (hasLateralCilia) {
        const finBladePts = [
            [0, -0.024 * S],
            [L.finLen * 0.42, -0.048 * S],
            [L.finLen * 0.92, -0.028 * S],
            [L.finLen, 0.008 * S],
            [L.finLen * 0.68, 0.046 * S],
            [L.finLen * 0.22, 0.038 * S],
            [0, 0.020 * S]
        ];

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? -1 : 1;
            const finPivot = markNamedPart(makeBonePivot(
                `fin_${side}_pivot`,
                basalHub,
                [sgn * L.finMountX, 0.008 * S, L.finMountZ],
                {
                    role: 'stabilizer_fin',
                    kind: 'skinned_bone',
                    order: 'YXZ',
                    axes: ['y', 'z'],
                    limitsDeg: side === 'l'
                        ? { y: [-20, 58], z: [-30, 35] }
                        : { y: [-58, 20], z: [-35, 30] }
                }
            ));

            const finOffset = makeOffsetGroup(
                finPivot,
                `fin_fold_offset_${side}`,
                [0, sgn * (-0.34 - foldAmount * 0.62), sgn * (-0.10 - foldAmount * 0.22)]
            );

            const knuckle = makeMesh(
                `fin_knuckle_${side}`,
                makeRoundedBox(0.046 * S, 0.044 * S, 0.046 * S, 0.012 * S, 2, 2.4),
                matHardware
            );
            knuckle.position.set(-sgn * 0.010 * S, 0, 0);
            finOffset.add(knuckle);

            const spar = makeMesh(
                `fin_spar_${side}`,
                makeTaperedTube([
                    [-sgn * 0.014 * S, 0, 0],
                    [sgn * L.finLen * 0.48, 0.022 * S, 0.036 * S],
                    [sgn * L.finLen * 0.96, 0.006 * S, 0.082 * S]
                ], [0.018 * S, 0.013 * S, 0.006 * S], 12, 8),
                matBioSkin
            );
            finOffset.add(spar);

            const mirroredPts = finBladePts.map(([px, py]) => [sgn * px, py]);
            const bladeGeo = makeBeveledExtrude(mirroredPts, 0.010 * S, 0.004 * S, {
                axis: 'z',
                cornerRadius: 0.010 * S,
                bevelSegments: 2
            });
            const blade = markNamedPart(makeMesh(`fin_blade_${side}`, bladeGeo, matMembrane));
            blade.position.set(0, 0, 0.024 * S);
            blade.rotation.y = -sgn * 0.24;
            finOffset.add(blade);

            for (const [cIdx, yOff] of [0.022 * S, -0.022 * S].entries()) {
                const ciliaRay = makeMesh(
                    `fin_cilia_${cIdx + 1}_${side}`,
                    makeTaperedTube([
                        [sgn * 0.020 * S, yOff * 0.5, 0.012 * S],
                        [sgn * L.finLen * 0.55, yOff * 1.15, 0.056 * S],
                        [sgn * L.finLen * 1.06, yOff * 0.85, 0.118 * S]
                    ], [0.007 * S, 0.005 * S, 0.0025 * S], 10, 6),
                    matHardware
                );
                finOffset.add(ciliaRay);
            }

            const tipGlow = makeMesh(
                `fin_tip_glow_${side}`,
                makeLatheProfile([
                    [0, -0.008 * S],
                    [0.012 * S, 0],
                    [0, 0.014 * S]
                ], 8),
                matCore,
                false
            );
            tipGlow.position.set(sgn * L.finLen * 0.94, 0.006 * S, 0.082 * S);
            finOffset.add(tipGlow);

            addSocket(`thruster_fx_${side}`, finOffset, [sgn * L.finLen, 0.006 * S, 0.095 * S], [0, -sgn * 0.25, 0], {
                accepts: ['vfx_thruster']
            });

            addCollider({
                name: `col_fin_${side}`,
                type: 'box',
                parentNode: finOffset,
                center: [sgn * L.finLen * 0.5, 0, 0.045 * S],
                rot: [0, -sgn * 0.24, 0],
                halfExtents: [L.finLen * 0.52, L.finChord * 0.45, 0.028 * S],
                layer: 'equipment'
            });
        }
    }

    // Standard Attachment Socket & Analytical Colliders
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'cape_gear' });

    addCollider({
        name: 'col_basal_hub',
        type: 'box',
        parentNode: basalHub,
        center: [0, 0, L.statorLen * 0.42],
        halfExtents: [L.padW * 0.52, L.padH * 0.50, L.statorLen * 0.65],
        layer: 'equipment'
    });

    addCollider({
        name: 'col_tail_filament',
        type: 'capsule',
        parentNode: tailRig.bones[1],
        center: [0, 0, L.tailLen * 0.22],
        radius: L.rTailBase * 1.45,
        height: L.tailLen * 0.68,
        axis: 'z',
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
        rigMetrics: {
            tailLength: Number(L.tailLen.toFixed(4)),
            finSpan: hasLateralCilia ? Number(((L.finMountX + L.finLen) * 2).toFixed(4)) : 0,
            hubDepth: Number(L.tailRootZ.toFixed(4))
        }
    });
}