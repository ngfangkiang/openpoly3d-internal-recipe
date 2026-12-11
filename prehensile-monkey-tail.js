// Asset: prehensile_monkey_tail | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Archetype: wearable_accessory (#5) | Rig: aquatic_flyer (5-bone skinned prehensile chain) | Pivot: attach-point
export const meta = {
    id: 'prehensile_monkey_tail',
    name: 'Prehensile Monkey Tail',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'aquatic_flyer',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_back', 'prehensile_grip', 'articulated_tail'],
    sceneTags: ['tail', 'monkey', 'wearable', 'beastkin', 'back_mount', 'prehensile'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'capuchin_brown', options: ['capuchin_brown', 'golden_macaque', 'jade_sun_wukong'] },
        fitClearance: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.2, step: 0.05 },
        tailLength: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.3, step: 0.1 },
        curlAmount: { type: 'number', group: 'state', default: 0.4, min: 0.0, max: 1.0, step: 0.2 },
        hasTailBand: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Capuchin Curl',
            values: { colorway: 'capuchin_brown', fitClearance: 1.0, tailLength: 1.0, curlAmount: 0.4, hasTailBand: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Tight Coiled Nimble',
            values: { colorway: 'capuchin_brown', fitClearance: 0.95, tailLength: 0.8, curlAmount: 0.8, hasTailBand: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Sage Wukong Longtail',
            values: { colorway: 'jade_sun_wukong', fitClearance: 1.1, tailLength: 1.3, curlAmount: 0.2, hasTailBand: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Spirit Jade Glow',
            values: { colorway: 'jade_sun_wukong', fitClearance: 1.0, tailLength: 1.1, curlAmount: 0.6, hasTailBand: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Golden Macaque Sweep',
            values: { colorway: 'golden_macaque', fitClearance: 1.05, tailLength: 1.2, curlAmount: 0.0, hasTailBand: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['monkey_king_staff', 'beastkin_ear_headband', 'jungle_explorer_pack', 'golden_banana_bunch'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, strictLayout, rand,
        makeMat, makeMesh, makeGroup, makeBonePivot, registerJoint,
        makeRoundedBox, makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, makeSkinnedTube,
        inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['capuchin_brown', 'golden_macaque', 'jade_sun_wukong'], 'capuchin_brown');
    const fitClearance = clamp(options.fitClearance, 0.9, 1.2, 1.0);
    const tailLength = clamp(options.tailLength, 0.8, 1.3, 1.0);
    const curlAmount = clamp(options.curlAmount, 0.0, 1.0, 0.4);
    const hasTailBand = options.hasTailBand !== undefined ? Boolean(options.hasTailBand) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, fitClearance, tailLength, curlAmount, hasTailBand, nightMode, scale: S });

    const PALETTES = {
        capuchin_brown: {
            fur: '#7A4B2A', furTip: '#C99663', gripPad: '#D89E82',
            leather: '#4E301B', cloth: '#C93B4B', brass: '#D4A24C', core: '#FF9E2C'
        },
        golden_macaque: {
            fur: '#C6863B', furTip: '#F5DFB0', gripPad: '#E6AE90',
            leather: '#5A3A22', cloth: '#2F6FD6', brass: '#E0B45A', core: '#FF3B6B'
        },
        jade_sun_wukong: {
            fur: '#8E4E26', furTip: '#E5B45B', gripPad: '#DDA080',
            leather: '#3E2723', cloth: '#B92C3A', brass: '#E2B649', core: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.capuchin_brown;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('cape_gear', {
        fitClearance,
        buildWidth: roleProfile.hostBuildWidth,
        pauldronsTier: 1
    });

    const L = strictLayout({
        S,
        padW: 0.165 * S * fitClearance,
        padH: 0.135 * S,
        padD: 0.028 * S,
        rootZ: Math.max(0.036 * S, (clr.backClearZ || 0.036) * S * 0.65),
        totalLen: 0.92 * S * tailLength,
        rBase: 0.042 * S,
        rMid: 0.031 * S,
        rTip: 0.017 * S,
        curlAmount,
        hasTailBand
    });

    const matFur = makeMat('mat_tail_fur', 'primary_surface', {
        color: pal.fur, roughness: 0.84, metalness: 0.02,
        microKind: 'cloth_fold', aoMode: 'warm', weathering: 'subtle'
    });
    const matFurTip = makeMat('mat_tail_fur_tip', 'secondary_trim', {
        color: pal.furTip, roughness: 0.82, metalness: 0.02,
        microKind: 'cloth_fold', aoMode: 'warm'
    });
    const matGripPad = makeMat('mat_grip_pad', 'organic_skin', {
        color: pal.gripPad, roughness: 0.48, metalness: 0.04,
        microKind: 'hide_wrinkle', aoMode: 'warm'
    });
    const matLeather = makeMat('mat_harness_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.72, metalness: 0.04,
        microKind: 'leather', aoMode: 'warm', weathering: 'subtle'
    });
    const matCloth = makeMat('mat_sash_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.78, metalness: 0.02,
        microKind: 'cloth_fold', aoMode: 'warm'
    });
    const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matCore = makeMat('mat_charm_core', 'emissive_core', {
        color: pal.core, roughness: 0.12, metalness: 0.12,
        emissive: pal.core, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: pal.core, dayEmissiveIntensity: 0.22,
        nightEmissive: pal.core, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const decalCrestMat = makeCanvasDecal('decal_monkey_crest', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.fillStyle = '#3B2314';
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.44, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.39, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = '#FFF6E5';
        ctx.lineWidth = w * 0.06;
        ctx.lineCap = 'round';
        ctx.beginPath();
        for (let i = 0; i <= 36; i++) {
            const t = i / 36;
            const ang = t * Math.PI * 2.6 - Math.PI * 0.5;
            const rad = w * (0.06 + t * 0.23);
            const px = cx + Math.cos(ang) * rad;
            const py = cy + Math.sin(ang) * rad;
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
        }
        ctx.stroke();
    }, { size: 256, clipCircle: true, roughness: 0.38, metalness: 0.25 });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.capuchin_brown;
        if (matByName.mat_tail_fur) matByName.mat_tail_fur.color.set(p.fur);
        if (matByName.mat_tail_fur_tip) matByName.mat_tail_fur_tip.color.set(p.furTip);
        if (matByName.mat_grip_pad) matByName.mat_grip_pad.color.set(p.gripPad);
        if (matByName.mat_harness_leather) matByName.mat_harness_leather.color.set(p.leather);
        if (matByName.mat_sash_cloth) matByName.mat_sash_cloth.color.set(p.cloth);
        if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
        if (matByName.mat_charm_core) {
            matByName.mat_charm_core.color.set(p.core);
            setDayEmissive(matByName.mat_charm_core, p.core, 0.22);
            setNightEmissive(matByName.mat_charm_core, p.core, 1.45);
        }
    });

    // 1. Hip-Mount Leather & Brass Harness (flush at z = 0 facing -Z, outer face +Z)
    const harnessGroup = markNamedPart(makeGroup('tail_harness_base'));
    animGroup.add(harnessGroup);

    const mountPad = markNamedPart(makeMesh(
        'tail_mount_pad',
        makeRoundedBox(L.padW, L.padH, L.padD, 0.012 * S, 2, 2.4),
        matLeather
    ));
    mountPad.position.set(0, 0, L.padD * 0.5);
    harnessGroup.add(mountPad);

    const escutcheon = markNamedPart(makeMesh(
        'tail_escutcheon_plate',
        makeRoundedBox(L.padW * 0.78, L.padH * 0.76, 0.018 * S, 0.008 * S, 2, 2.5),
        matBrass
    ));
    escutcheon.position.set(0, 0, L.padD + 0.005 * S);
    harnessGroup.add(escutcheon);

    const crestMedallion = makeMesh(
        'tail_crest_boss',
        makeLatheProfile([
            [0, 0], [0.032 * S, 0], [0.034 * S, 0.005 * S], [0.030 * S, 0.012 * S], [0, 0.012 * S]
        ], 16),
        matBrass
    );
    crestMedallion.rotation.x = Math.PI * 0.5;
    crestMedallion.position.set(0, L.padH * 0.44, L.padD + 0.004 * S);
    harnessGroup.add(crestMedallion);
    mountSurfaceDecal('decal_harness_crest', crestMedallion, decalCrestMat, [0.052 * S, 0.052 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    const rivetOffsets = [
        [-L.padW * 0.30, L.padH * 0.27],
        [L.padW * 0.30, L.padH * 0.27],
        [-L.padW * 0.30, -L.padH * 0.27],
        [L.padW * 0.30, -L.padH * 0.27]
    ];
    for (let i = 0; i < rivetOffsets.length; i++) {
        const [rx, ry] = rivetOffsets[i];
        const rMesh = makeMesh(
            `harness_rivet_${i + 1}`,
            makeLatheProfile([
                [0, 0], [0.009 * S, 0], [0.008 * S, 0.006 * S], [0.004 * S, 0.010 * S], [0, 0.011 * S]
            ], 10),
            matBrass
        );
        rMesh.rotation.x = Math.PI * 0.5;
        rMesh.position.set(rx, ry, L.padD + 0.010 * S);
        harnessGroup.add(rMesh);
    }

    // Side belt-cinch straps curving gently around waist contour + brass keeper buckles
    for (const sgn of [-1, 1]) {
        const tag = sgn < 0 ? 'l' : 'r';
        const strapPts = [
            [sgn * L.padW * 0.42, 0, L.padD * 0.55],
            [sgn * (L.padW * 0.66), -0.006 * S, L.padD * 0.35],
            [sgn * (L.padW * 0.86), -0.012 * S, -0.010 * S]
        ];
        const strapMesh = makeMesh(
            `harness_strap_${tag}`,
            makeTaperedTube(strapPts, [0.022 * S, 0.020 * S, 0.018 * S], 10, 8, {
                profile: 'strap', aspect: 0.38, normalHint: [0, 0, 1]
            }),
            matLeather
        );
        harnessGroup.add(strapMesh);

        const buckleMesh = makeMesh(
            `harness_buckle_${tag}`,
            makeRoundedBox(0.018 * S, 0.044 * S, 0.016 * S, 0.005 * S, 2, 2.3),
            matBrass
        );
        buckleMesh.position.set(sgn * L.padW * 0.58, -0.004 * S, L.padD * 0.46);
        buckleMesh.rotation.y = -sgn * 0.28;
        harnessGroup.add(buckleMesh);
    }

    // Socket flange collar where the tail emerges
    const rootFlange = makeMesh(
        'tail_root_flange',
        makeLatheProfile([
            [0, 0], [L.rBase * 1.38, 0], [L.rBase * 1.44, 0.012 * S],
            [L.rBase * 1.24, 0.026 * S], [L.rBase * 1.04, 0.032 * S], [0, 0.032 * S]
        ], 16),
        matBrass
    );
    rootFlange.rotation.x = Math.PI * 0.5;
    rootFlange.position.set(0, -0.006 * S, L.padD * 0.82);
    harnessGroup.add(rootFlange);

    // 2. Articulated Prehensile Monkey Tail (5-bone skinned chain)
    const tailPivot = markNamedPart(makeBonePivot('tail_pivot', animGroup, [0, -0.006 * S, L.rootZ], {
        role: 'tail_root', kind: 'skinned_bone', order: 'YXZ',
        axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-12, 45], y: [-48, 48], z: [-35, 35] }
    }));

    // Build expressive prehensile S-curve + spiral hook driven by tailLength & curlAmount
    const sampleCount = 13;
    const tailPts = [];
    const tailRadii = [];
    const segLen = L.totalLen;
    const curlTurns = 0.28 + L.curlAmount * 0.72;
    const curlRadius = (0.125 - L.curlAmount * 0.038) * S * Math.sqrt(tailLength);

    // First point buried cleanly inside root flange
    tailPts.push([0, 0, -0.018 * S]);
    tailRadii.push(L.rBase * 1.04);

    let px = 0;
    let py = 0;
    let pz = 0;
    const bodySteps = 7;
    for (let i = 1; i <= bodySteps; i++) {
        const u = i / bodySteps;
        pz = segLen * 0.62 * u;
        py = (-0.08 * Math.sin(u * Math.PI * 0.92) + 0.16 * Math.pow(u, 1.85)) * S * tailLength;
        px = (0.045 * Math.sin(u * Math.PI * 1.25)) * S;
        tailPts.push([px, py, pz]);
        tailRadii.push(L.rBase * (1 - u * 0.32) + L.rMid * (u * 0.32));
    }

    // Distal prehensile spiral hook
    const hookSteps = sampleCount - bodySteps;
    const centerY = py + curlRadius * 0.92;
    const centerZ = pz + curlRadius * 0.16;
    const baseAngle = -Math.PI * 0.56;
    const sweepRad = curlTurns * Math.PI * 1.48;
    for (let j = 1; j <= hookSteps; j++) {
        const v = j / hookSteps;
        const ang = baseAngle + sweepRad * v;
        const rSpiral = curlRadius * (1.0 - v * (0.28 + L.curlAmount * 0.24));
        const hz = centerZ + Math.cos(ang) * rSpiral;
        const hy = centerY + Math.sin(ang) * rSpiral;
        const hx = px + (0.022 * v - 0.016 * Math.sin(v * Math.PI)) * S;
        tailPts.push([hx, hy, hz]);
        tailRadii.push(L.rMid * (1 - v) + L.rTip * v);
    }

    const tailRig = makeSkinnedTube('monkey_tail_body', tailPts, tailRadii, matFur, {
        boneCount: 5,
        bonePrefix: 'tail',
        parent: tailPivot,
        pinRoot: true,
        tubularSeg: 32,
        radialSeg: 12,
        profile: 'round',
        normalHint: [0, 1, 0]
    });
    markNamedPart(tailRig.mesh);

    // Register all 5 tail bones with progressive prehensile mobility
    const boneLimits = [
        { x: [-14, 38], y: [-38, 38], z: [-24, 24] },
        { x: [-28, 48], y: [-42, 42], z: [-28, 28] },
        { x: [-38, 56], y: [-46, 46], z: [-32, 32] },
        { x: [-52, 68], y: [-48, 48], z: [-36, 36] },
        { x: [-65, 82], y: [-52, 52], z: [-40, 40] }
    ];
    for (let i = 0; i < tailRig.bones.length; i++) {
        const b = markNamedPart(tailRig.bones[i]);
        registerJoint(b, {
            role: 'tail_chain',
            kind: 'skinned_bone',
            order: 'YXZ',
            axes: ['x', 'y', 'z'],
            limitsDeg: boneLimits[i] || boneLimits[4]
        });
    }

    // Root fur ruff collar tufts around tail emergence (hides collar transition)
    const ruffCount = 6;
    for (let i = 0; i < ruffCount; i++) {
        const ang = (i / ruffCount) * Math.PI * 2 + 0.2;
        const rTuft = makeMesh(
            `tail_root_ruff_${i + 1}`,
            makeSmoothBlob(0.022 * S, { scaleX: 0.72, scaleY: 0.72, scaleZ: 1.55, amp: 0.14, seed: 31 + i * 7 }),
            i % 2 === 0 ? matFur : matFurTip
        );
        const rad = L.rBase * 0.94;
        rTuft.position.set(Math.cos(ang) * rad, Math.sin(ang) * rad, 0.018 * S);
        rTuft.rotation.set(-Math.sin(ang) * 0.32, Math.cos(ang) * 0.32, ang);
        tailPivot.add(rTuft);
    }

    // Mid-tail sculpted dorsal fur-lock tufts on bones 1 & 2 for organic vinyl silhouette
    const b1 = tailRig.bones[1] || tailPivot;
    const b2 = tailRig.bones[2] || b1;
    const b3 = tailRig.bones[3] || b2;
    const b4 = tailRig.bones[4] || tailRig.tipBone;

    const midTuftDefs = [
        { host: b1, name: 'tail_fur_tuft_1', pos: [0.008 * S, L.rBase * 0.74, 0.045 * S], rot: [0.42, 0.12, -0.15], sc: 1.05, mat: matFur },
        { host: b2, name: 'tail_fur_tuft_2', pos: [-0.010 * S, L.rMid * 0.84, 0.040 * S], rot: [0.36, -0.16, 0.18], sc: 0.92, mat: matFurTip },
        { host: b3, name: 'tail_fur_tuft_3', pos: [0.006 * S, L.rMid * 0.76, 0.025 * S], rot: [0.28, 0.10, -0.12], sc: 0.80, mat: matFur }
    ];
    for (let i = 0; i < midTuftDefs.length; i++) {
        const td = midTuftDefs[i];
        const tGeo = makeLatheProfile([
            [0, 0], [0.013 * S * td.sc, 0.008 * S], [0.011 * S * td.sc, 0.028 * S],
            [0.005 * S * td.sc, 0.052 * S], [0, 0.064 * S * td.sc]
        ], 10);
        const tMesh = makeMesh(td.name, tGeo, td.mat);
        tMesh.position.set(td.pos[0], td.pos[1], td.pos[2]);
        tMesh.rotation.set(td.rot[0] + (rand() - 0.5) * 0.06, td.rot[1], td.rot[2]);
        td.host.add(tMesh);
    }

    // 3. Tactile Underside Prehensile Grip Pad (signature monkey tail anatomy on bone 4)
    const tipEnd = tailRig.tipLocalPos;
    const padPts = [
        [tipEnd[0] * 0.12, tipEnd[1] * 0.12 - 0.008 * S, tipEnd[2] * 0.12],
        [tipEnd[0] * 0.52, tipEnd[1] * 0.52 - 0.011 * S, tipEnd[2] * 0.52],
        [tipEnd[0] * 0.88, tipEnd[1] * 0.88 - 0.007 * S, tipEnd[2] * 0.88]
    ];
    const gripPadMesh = markNamedPart(makeMesh(
        'tail_prehensile_grip_pad',
        makeTaperedTube(padPts, [L.rTip * 0.82, L.rTip * 0.76, L.rTip * 0.54], 10, 8, {
            profile: 'd_trim', aspect: 0.55, normalHint: [0, -1, 0]
        }),
        matGripPad
    ));
    b4.add(gripPadMesh);

    // 4. Multi-tuft Contrasting Tail Tip Plume
    const tipGroup = makeGroup('tail_tip_tuft_cluster');
    tipGroup.position.set(tipEnd[0], tipEnd[1], tipEnd[2]);
    const tTan = tailRig.tipTangent || [0, 1, 0];
    const tipQuat = new THREE.Quaternion().setFromUnitVectors(
        new THREE.Vector3(0, 1, 0),
        new THREE.Vector3(tTan[0], tTan[1], tTan[2]).normalize()
    );
    tipGroup.quaternion.copy(tipQuat);
    b4.add(tipGroup);

    const tipMain = markNamedPart(makeMesh(
        'tail_tip_plume_main',
        makeLatheProfile([
            [0, -0.012 * S], [L.rTip * 0.92, -0.006 * S], [L.rTip * 1.28, 0.018 * S],
            [L.rTip * 0.96, 0.050 * S], [L.rTip * 0.42, 0.078 * S], [0, 0.095 * S]
        ], 12),
        matFurTip
    ));
    tipGroup.add(tipMain);

    for (const sgn of [-1, 1]) {
        const sideTag = sgn < 0 ? 'l' : 'r';
        const sidePlume = makeMesh(
            `tail_tip_plume_${sideTag}`,
            makeLatheProfile([
                [0, -0.008 * S], [L.rTip * 0.62, 0], [L.rTip * 0.74, 0.020 * S],
                [L.rTip * 0.36, 0.048 * S], [0, 0.062 * S]
            ], 10),
            matFur
        );
        sidePlume.position.set(sgn * L.rTip * 0.42, 0.006 * S, -0.004 * S);
        sidePlume.rotation.z = -sgn * 0.34;
        tipGroup.add(sidePlume);
    }

    // 5. Optional Structure Knob: Ornate Sun Wukong / Adventurer Tail Band & Spirit Charm
    if (L.hasTailBand) {
        const bandGroup = markNamedPart(makeGroup('tail_band_assembly'));
        bandGroup.position.set(0, 0, 0.048 * S);
        bandGroup.rotation.x = Math.PI * 0.5;
        b1.add(bandGroup);

        const rBand = L.rBase * 0.98;
        const clothWrap = makeMesh(
            'tail_band_cloth',
            makeLatheProfile([
                [0, -0.030 * S], [rBand * 1.12, -0.030 * S], [rBand * 1.18, 0],
                [rBand * 1.12, 0.030 * S], [0, 0.030 * S]
            ], 16),
            matCloth
        );
        bandGroup.add(clothWrap);

        for (const [idx, yOff] of [[-0.032 * S], [0.032 * S]].entries()) {
            const ring = makeMesh(
                `tail_band_ring_${idx + 1}`,
                makeLatheProfile([
                    [0, -0.007 * S], [rBand * 1.22, -0.007 * S], [rBand * 1.28, 0],
                    [rBand * 1.22, 0.007 * S], [0, 0.007 * S]
                ], 16),
                matBrass
            );
            ring.position.y = yOff[0];
            bandGroup.add(ring);
        }

        // Asymmetric hanging spirit-bead charm on outer right flank (+X in local bone space)
        const charmAnchorX = rBand * 1.26;
        const charmLoop = makeMesh(
            'tail_charm_loop',
            makeRoundedBox(0.014 * S, 0.014 * S, 0.022 * S, 0.004 * S, 2, 2.2),
            matBrass
        );
        charmLoop.position.set(charmAnchorX, 0, -0.008 * S);
        bandGroup.add(charmLoop);

        const corePivot = markNamedPart(makeBonePivot('core_pivot', b1, [charmAnchorX + 0.016 * S, -0.028 * S, 0.048 * S], {
            role: 'energy_core', kind: 'skinned_bone', order: 'XYZ',
            axes: ['y'], limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));

        const charmBezel = makeMesh(
            'tail_charm_bezel',
            makeLatheProfile([
                [0, -0.022 * S], [0.016 * S, -0.020 * S], [0.020 * S, 0],
                [0.016 * S, 0.020 * S], [0, 0.022 * S]
            ], 12),
            matBrass
        );
        charmBezel.scale.set(0.55, 1.0, 1.0);
        corePivot.add(charmBezel);

        const charmGem = markNamedPart(makeMesh(
            'tail_charm_gem',
            makeFaceted(new THREE.OctahedronGeometry(0.020 * S, 0)),
            matCore,
            false
        ));
        corePivot.add(charmGem);

        const charmTassel = makeMesh(
            'tail_charm_tassel',
            makeLatheProfile([
                [0, -0.056 * S], [0.013 * S, -0.052 * S], [0.010 * S, -0.032 * S],
                [0.005 * S, -0.018 * S], [0, -0.016 * S]
            ], 12),
            matCloth
        );
        corePivot.add(charmTassel);
    }

    // 6. Standard Sockets & Analytical Colliders
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'cape_gear' });
    addSocket('tail_grip', b4, tipEnd, [0, 0, 0], { accepts: ['pickup', 'prop_small', 'tool'] });

    addCollider({
        name: 'col_tail_harness',
        type: 'box',
        parentNode: animGroup,
        center: [0, 0, L.padD * 0.65],
        halfExtents: [L.padW * 0.56, L.padH * 0.52, L.padD * 0.9],
        layer: 'equipment'
    });
    addCollider({
        name: 'col_tail_mid',
        type: 'capsule',
        parentNode: b1,
        center: [0, 0, L.totalLen * 0.14],
        radius: L.rBase * 1.15,
        height: L.totalLen * 0.34,
        axis: 'z',
        layer: 'equipment'
    });
    addCollider({
        name: 'col_tail_tip',
        type: 'sphere',
        parentNode: b4,
        center: [tipEnd[0] * 0.5, tipEnd[1] * 0.5, tipEnd[2] * 0.5],
        radius: Math.max(0.065 * S, L.rMid * 2.2),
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
            tailLength: Number(L.totalLen.toFixed(4)),
            rootClearZ: Number(L.rootZ.toFixed(4))
        }
    });
}