// Asset: flagella_tail | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Bioluminescent Flagella Tail wearable back accessory with basal-body carapace hub,
// 4-bone skinned primary whip, optional flanking flagella filaments, and glowing bio-core.

export const meta = {
    id: 'flagella_tail',
    name: 'Bioluminescent Flagella Tail',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'aquatic_flyer',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'socket',
        clearanceRadius: 0.65,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['equippable_back', 'articulated_tail', 'bioluminescent'],
    sceneTags: ['tail', 'flagella', 'wearable', 'bioluminescent', 'aquatic', 'alien', 'back_mount'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'abyssal_cyan', options: ['abyssal_cyan', 'coral_amber', 'void_magenta'] },
        fitClearance: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 },
        tailLength: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.35, step: 0.1 },
        tendrilPairs: { type: 'number', group: 'structure', default: 1, min: 0, max: 2, step: 1 },
        curlAmount: { type: 'number', group: 'state', default: 0.35, min: 0.0, max: 1.0, step: 0.15 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Abyssal Bio-Whip',
            values: { colorway: 'abyssal_cyan', fitClearance: 1.0, tailLength: 1.0, tendrilPairs: 1, curlAmount: 0.35, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Coiled Single Whip',
            values: { colorway: 'abyssal_cyan', fitClearance: 0.9, tailLength: 0.75, tendrilPairs: 0, curlAmount: 0.8, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Reef Plume',
            values: { colorway: 'coral_amber', fitClearance: 1.15, tailLength: 1.35, tendrilPairs: 2, curlAmount: 0.2, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Nocturnal Void Glow',
            values: { colorway: 'void_magenta', fitClearance: 1.05, tailLength: 1.1, tendrilPairs: 1, curlAmount: 0.5, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Extended Quad Filaments',
            values: { colorway: 'void_magenta', fitClearance: 1.0, tailLength: 1.2, tendrilPairs: 2, curlAmount: 0.05, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['abyssal_gill_hood', 'biolum_jelly_lantern', 'reef_diver_backpack', 'coral_trident_staff'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, strictLayout, rand,
        makeMat, makeMesh, makeBonePivot, makeRoundedBox, makeLatheProfile,
        makeBeveledExtrude, makeSmoothBlob, makeFaceted, makeSkinnedTube,
        makeCanvasDecal, mountSurfaceDecal,
        inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['abyssal_cyan', 'coral_amber', 'void_magenta'], 'abyssal_cyan');
    const fitClearance = clamp(options.fitClearance, 0.85, 1.25, 1.0);
    const tailLength = clamp(options.tailLength, 0.75, 1.35, 1.0);
    const tendrilPairs = clampInt(options.tendrilPairs, 0, 2, 1);
    const curlAmount = clamp(options.curlAmount, 0.0, 1.0, 0.35);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, fitClearance, tailLength, tendrilPairs, curlAmount, nightMode, scale: S });

    const PALETTES = {
        abyssal_cyan: {
            chitin: '#1F566E',
            skin: '#2FA4B8',
            leather: '#4B362A',
            brass: '#D4A24C',
            fin: '#7CE8F8',
            core: '#00E5FF'
        },
        coral_amber: {
            chitin: '#7A3540',
            skin: '#D66552',
            leather: '#5A3A22',
            brass: '#D9AE59',
            fin: '#FFD18C',
            core: '#FF9E2C'
        },
        void_magenta: {
            chitin: '#3C2A59',
            skin: '#6E4191',
            leather: '#352B3D',
            brass: '#B8C4D0',
            fin: '#F294C0',
            core: '#FF3B6B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.abyssal_cyan;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('cape_gear', {
        fitClearance,
        buildWidth: roleProfile.hostBuildWidth,
        pauldronsTier: roleProfile.recommendedPauldronsTier
    });

    const L = strictLayout({
        S,
        hubZ: Math.max(0.052 * S, (clr.backClearZ || 0.048) * S * fitClearance),
        hubW: 0.21 * S,
        hubH: 0.22 * S,
        hubD: 0.068 * S,
        tailLen: 0.92 * S * tailLength,
        rWhipBase: 0.044 * S,
        rWhipMid: 0.026 * S,
        rWhipTip: 0.008 * S,
        rTendrilBase: 0.018 * S,
        rTendrilTip: 0.004 * S,
        rCiliaBase: 0.014 * S,
        rCiliaTip: 0.0035 * S,
        rCore: 0.036 * S,
        rVial: 0.018 * S,
        curlAmp: (0.04 + curlAmount * 0.14) * S * tailLength,
        curlLift: (0.06 + curlAmount * 0.16) * S * tailLength
    });

    const matChitin = makeMat('mat_chitin_shell', 'primary_surface', {
        color: pal.chitin, roughness: 0.44, metalness: 0.06, microKind: 'scales'
    });
    const matLeather = makeMat('mat_leather_pad', 'secondary_trim', {
        color: pal.leather, roughness: 0.78, metalness: 0.03, microKind: 'leather'
    });
    const matBrass = makeMat('mat_bio_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.55, hdrMetalness: 0.88
    });
    const matSkin = makeMat('mat_flagella_skin', 'organic_skin', {
        color: pal.skin, roughness: 0.42, metalness: 0.04, microKind: 'hide_wrinkle'
    });
    const matFin = makeMat('mat_fin_membrane', 'glass_clear', {
        color: pal.fin, roughness: 0.12, metalness: 0.12,
        transparent: true, opacity: 0.64, side: THREE.FrontSide, depthWrite: false
    });
    const matCore = makeMat('mat_bio_core', 'emissive_core', {
        color: pal.core, roughness: 0.14, metalness: 0.10,
        emissive: pal.core, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: pal.core, dayEmissiveIntensity: 0.28,
        nightEmissive: pal.core, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const decalMat = makeCanvasDecal('mat_basal_emblem', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rMax = w * 0.44;
        ctx.fillStyle = pal.chitin;
        ctx.beginPath();
        ctx.arc(cx, cy, rMax, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(cx, cy, rMax * 0.86, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = pal.core;
        ctx.lineWidth = w * 0.045;
        ctx.lineCap = 'round';
        ctx.beginPath();
        for (let i = 0; i <= 48; i++) {
            const t = i / 48;
            const ang = t * Math.PI * 3.2;
            const rad = rMax * (0.14 + 0.52 * t);
            const px = cx + Math.cos(ang) * rad;
            const py = cy + Math.sin(ang) * rad;
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
        }
        ctx.stroke();
        ctx.fillStyle = '#FFF6E5';
        ctx.beginPath();
        ctx.arc(cx, cy, rMax * 0.14, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 256,
        clipCircle: true,
        roughness: 0.36,
        metalness: 0.12,
        dayEmissive: pal.core,
        dayEmissiveIntensity: 0.18,
        nightEmissive: pal.core,
        nightEmissiveIntensity: 0.95,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.abyssal_cyan;
        if (matByName.mat_chitin_shell) matByName.mat_chitin_shell.color.set(p.chitin);
        if (matByName.mat_leather_pad) matByName.mat_leather_pad.color.set(p.leather);
        if (matByName.mat_bio_brass) matByName.mat_bio_brass.color.set(p.brass);
        if (matByName.mat_flagella_skin) matByName.mat_flagella_skin.color.set(p.skin);
        if (matByName.mat_fin_membrane) matByName.mat_fin_membrane.color.set(p.fin);
        if (matByName.mat_bio_core) {
            matByName.mat_bio_core.color.set(p.core);
            setDayEmissive(matByName.mat_bio_core, p.core, 0.28);
            setNightEmissive(matByName.mat_bio_core, p.core, 1.45);
        }
        if (matByName.mat_basal_emblem) {
            setDayEmissive(matByName.mat_basal_emblem, p.core, 0.18);
            setNightEmissive(matByName.mat_basal_emblem, p.core, 0.95);
        }
    });

    // ---- 1. Basal-Body Carapace Hub (Back-Mount Space: -Z faces host, +Z extends outward) ----
    const hubBone = markNamedPart(makeBonePivot('harness_hub_pivot', animGroup, [0, 0, L.hubZ], {
        role: 'tail_hub', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'],
        limitsDeg: { x: [-8, 12], y: [-12, 12] }
    }));

    const mountPad = makeMesh('basal_mount_pad', makeRoundedBox(L.hubW * 0.86, L.hubH * 0.88, 0.036 * S, 0.012 * S, 2, 2.4), matLeather);
    mountPad.position.set(0, 0, -L.hubZ + 0.018 * S);
    hubBone.add(mountPad);

    const carapace = markNamedPart(makeMesh('basal_carapace_shell', makeRoundedBox(L.hubW, L.hubH, L.hubD, 0.022 * S, 2, 2.5, 0.88), matChitin));
    carapace.position.set(0, 0.006 * S, -0.004 * S);
    hubBone.add(carapace);

    const dorsalRidge = makeMesh('basal_dorsal_ridge', makeSmoothBlob(0.068 * S, {
        wSeg: 14, hSeg: 10, amp: 0.06, freq: 2.2, scaleX: 1.05, scaleY: 0.72, scaleZ: 0.75, seed: 11
    }), matChitin);
    dorsalRidge.position.set(0, L.hubH * 0.44, 0.002 * S);
    hubBone.add(dorsalRidge);

    const collarProfileOuter = [
        [0, -0.016 * S],
        [0.068 * S, -0.016 * S],
        [0.074 * S, -0.006 * S],
        [0.072 * S, 0.010 * S],
        [0.060 * S, 0.022 * S],
        [0, 0.022 * S]
    ];
    const collarOuter = makeMesh('basal_collar_outer', makeLatheProfile(collarProfileOuter, 18), matBrass);
    collarOuter.rotation.x = Math.PI * 0.5;
    collarOuter.position.set(0, -0.024 * S, 0.030 * S);
    hubBone.add(collarOuter);

    const collarProfileInner = [
        [0, -0.012 * S],
        [0.056 * S, -0.012 * S],
        [0.060 * S, 0.002 * S],
        [0.052 * S, 0.016 * S],
        [0, 0.016 * S]
    ];
    const collarInner = makeMesh('basal_collar_inner', makeLatheProfile(collarProfileInner, 16), matChitin);
    collarInner.rotation.x = Math.PI * 0.5;
    collarInner.position.set(0, -0.024 * S, 0.048 * S);
    hubBone.add(collarInner);

    // Back-Mount Handedness Iron Law: local -X = anatomical Left ('l'), local +X = anatomical Right ('r')
    for (const [side, sgn] of [['l', -1], ['r', 1]]) {
        const clampGeo = makeRoundedBox(0.054 * S, 0.115 * S, 0.042 * S, 0.014 * S, 2, 2.4, 0.82);
        const sideClamp = makeMesh(`basal_clamp_${side}`, clampGeo, matBrass);
        sideClamp.position.set(sgn * (L.hubW * 0.46), 0.012 * S, 0.002 * S);
        sideClamp.rotation.z = -sgn * 0.14;
        hubBone.add(sideClamp);

        for (const [idx, ry] of [[-0.032, 0], [0.036, 1]]) {
            const rivet = makeMesh(`basal_rivet_${side}_${ry}`, makeLatheProfile([
                [0, 0], [0.011 * S, 0], [0.010 * S, 0.008 * S], [0.005 * S, 0.013 * S], [0, 0.014 * S]
            ], 8), matBrass);
            rivet.rotation.x = Math.PI * 0.5;
            rivet.position.set(sgn * (L.hubW * 0.46), 0.012 * S + idx * S, 0.019 * S);
            hubBone.add(rivet);
        }
    }

    // Hero Asymmetry: Bioluminescent specimen vial mounted on anatomical Left (-X) flank
    const vialTiltZ = 0.24;
    const vialBaseX = -L.hubW * 0.52;
    const vialBaseY = -0.046 * S;
    const vialBaseZ = 0.018 * S;
    const vialCap = makeMesh('asym_vial_cap', makeLatheProfile([
        [0, -0.012 * S], [L.rVial * 1.18, -0.012 * S], [L.rVial * 1.22, 0.004 * S], [L.rVial * 0.95, 0.014 * S], [0, 0.014 * S]
    ], 12), matBrass);
    vialCap.position.set(vialBaseX, vialBaseY + 0.036 * S, vialBaseZ);
    vialCap.rotation.z = vialTiltZ;
    const vialGlass = makeMesh('asym_vial_glass', makeLatheProfile([
        [0, -0.044 * S], [L.rVial * 0.85, -0.038 * S], [L.rVial, -0.018 * S], [L.rVial, 0.026 * S], [L.rVial * 0.82, 0.034 * S], [0, 0.034 * S]
    ], 14), matFin, false);
    vialGlass.position.set(vialBaseX - 0.004 * S, vialBaseY, vialBaseZ);
    vialGlass.rotation.z = vialTiltZ;
    const vialFluid = makeMesh('asym_vial_fluid', makeLatheProfile([
        [0, -0.036 * S], [L.rVial * 0.68, -0.030 * S], [L.rVial * 0.74, -0.012 * S], [L.rVial * 0.72, 0.012 * S], [0, 0.012 * S]
    ], 12), matCore, false);
    vialFluid.position.set(vialBaseX - 0.004 * S, vialBaseY, vialBaseZ);
    vialFluid.rotation.z = vialTiltZ;
    hubBone.add(vialCap, vialGlass, vialFluid);

    // Central Bio-Core Node (core_pivot)
    const corePivot = markNamedPart(makeBonePivot('core_pivot', hubBone, [0, 0.056 * S, 0.034 * S], {
        role: 'energy_core', kind: 'skinned_bone', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 14, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreBezel = makeMesh('core_bezel', makeLatheProfile([
        [0, -0.010 * S], [L.rCore * 1.25, -0.010 * S], [L.rCore * 1.30, 0.004 * S], [L.rCore * 1.05, 0.014 * S], [0, 0.014 * S]
    ], 14), matBrass);
    coreBezel.rotation.x = Math.PI * 0.5;
    const coreCrystal = makeMesh('core_crystal', makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)), matCore, false);
    coreCrystal.scale.set(0.92, 1.08, 0.68);
    coreCrystal.position.set(0, 0, 0.012 * S);
    corePivot.add(coreBezel, coreCrystal);

    mountSurfaceDecal('basal_emblem_decal', carapace, decalMat, [0.088 * S, 0.088 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: hubBone
    });

    // ---- 2. Primary 4-Bone Skinned Flagella Whip (tail_pivot -> tail_1..4_bone) ----
    const tailPivot = markNamedPart(makeBonePivot('tail_pivot', hubBone, [0, -0.024 * S, 0.044 * S], {
        role: 'tail_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-10, 48], y: [-38, 38], z: [-28, 28] }
    }));

    const mainPts = [];
    const mainRadii = [];
    const mainSegs = 9;
    for (let i = 0; i <= mainSegs; i++) {
        const u = i / mainSegs;
        const z = -0.024 * S + u * L.tailLen;
        const waveX = Math.sin(u * Math.PI * 2.15) * L.curlAmp * (0.25 + 0.75 * u);
        const waveY = -0.14 * S * Math.sin(u * Math.PI * 0.72) + Math.pow(u, 2.1) * L.curlLift;
        mainPts.push([waveX, waveY, z]);
        const r = u < 0.45
            ? L.rWhipBase + (L.rWhipMid - L.rWhipBase) * (u / 0.45)
            : L.rWhipMid + (L.rWhipTip - L.rWhipMid) * ((u - 0.45) / 0.55);
        mainRadii.push(r);
    }

    const tailRig = makeSkinnedTube('flagella_main_whip', mainPts, mainRadii, matSkin, {
        boneCount: 4, bonePrefix: 'tail', parent: tailPivot, pinRoot: true,
        tubularSeg: 28, radialSeg: 10, profile: 'round', normalHint: [0, 1, 0]
    });
    markNamedPart(tailRig.mesh);

    // Chitin rings & glowing bio-nodes riding on tail_1..3_bone
    const ringScales = [0.040 * S, 0.030 * S, 0.020 * S];
    const nodeRadii = [0.016 * S, 0.013 * S, 0.010 * S];
    for (let i = 0; i < 3; i++) {
        const b = tailRig.bones[i + 1];
        if (!b) continue;
        const rRing = ringScales[i];
        const ringGeo = makeLatheProfile([
            [0, -0.010 * S], [rRing * 1.12, -0.010 * S], [rRing * 1.24, 0], [rRing * 1.12, 0.010 * S], [0, 0.010 * S]
        ], 12);
        const ringMesh = makeMesh(`whip_ring_${i + 1}`, ringGeo, i % 2 === 0 ? matBrass : matChitin);
        ringMesh.rotation.x = Math.PI * 0.5;
        b.add(ringMesh);

        const rNode = nodeRadii[i];
        const nodeMesh = makeMesh(`whip_node_${i + 1}`, makeSmoothBlob(rNode, {
            wSeg: 10, hSeg: 8, amp: 0.05, scaleX: 0.92, scaleY: 1.15, scaleZ: 1.25, seed: 20 + i
        }), matCore, false);
        nodeMesh.position.set((i % 2 === 0 ? -1 : 1) * rRing * 0.32, rRing * 0.88, 0);
        b.add(nodeMesh);
    }

    // Terminal Bioluminescent Lantern Bulb & Translucent Caudal Ribbon Fins on tipBone
    const tipBulb = markNamedPart(makeMesh('whip_tip_bulb', makeSmoothBlob(0.024 * S, {
        wSeg: 12, hSeg: 10, amp: 0.05, scaleX: 0.86, scaleY: 0.96, scaleZ: 1.45, seed: 42
    }), matCore, false));
    tipBulb.position.set(...tailRig.tipLocalPos);
    tailRig.tipBone.add(tipBulb);

    const upperFinPts = [
        [0, 0],
        [0.028 * S, 0.012 * S],
        [0.088 * S, 0.062 * S],
        [0.145 * S, 0.054 * S],
        [0.112 * S, 0.010 * S],
        [0.048 * S, -0.008 * S]
    ];
    const tipFinUpper = makeMesh('whip_tip_fin_upper', makeBeveledExtrude(upperFinPts, 0.007 * S, 0.002 * S, {
        axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2
    }), matFin, false);
    tipFinUpper.position.set(tailRig.tipLocalPos[0], tailRig.tipLocalPos[1] + 0.006 * S, tailRig.tipLocalPos[2] - 0.032 * S);
    tailRig.tipBone.add(tipFinUpper);

    const lowerFinPts = [
        [0, 0],
        [0.030 * S, -0.010 * S],
        [0.082 * S, -0.048 * S],
        [0.125 * S, -0.036 * S],
        [0.095 * S, -0.006 * S],
        [0.038 * S, 0.006 * S]
    ];
    const tipFinLower = makeMesh('whip_tip_fin_lower', makeBeveledExtrude(lowerFinPts, 0.007 * S, 0.002 * S, {
        axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2
    }), matFin, false);
    tipFinLower.position.set(tailRig.tipLocalPos[0], tailRig.tipLocalPos[1] - 0.006 * S, tailRig.tipLocalPos[2] - 0.028 * S);
    tailRig.tipBone.add(tipFinLower);

    // ---- 3. Optional Flanking Flagella Filaments (Structure Knob: tendrilPairs 0..2) ----
    if (tendrilPairs >= 1) {
        for (const [side, sgn] of [['l', -1], ['r', 1]]) {
            const rootPos = [sgn * 0.068 * S, -0.038 * S, 0.032 * S];
            const socketGeo = makeLatheProfile([
                [0, -0.010 * S], [0.026 * S, -0.010 * S], [0.028 * S, 0.004 * S], [0.021 * S, 0.014 * S], [0, 0.014 * S]
            ], 10);
            const socketMesh = makeMesh(`tendril_socket_${side}`, socketGeo, matBrass);
            socketMesh.rotation.x = Math.PI * 0.5;
            socketMesh.rotation.z = -sgn * 0.35;
            socketMesh.position.set(...rootPos);
            hubBone.add(socketMesh);

            const tPivot = makeBonePivot(`tendril_${side}_pivot`, hubBone, rootPos, {
                role: 'flagella_tendril', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
                limitsDeg: { x: [-10, 42], y: [-35, 35], z: [-30, 30] }
            });
            const phaseOffset = side === 'l' ? 0.28 : -0.18;
            const tLen = L.tailLen * (side === 'l' ? 0.68 : 0.64);
            const tPts = [];
            const tRad = [];
            for (let i = 0; i <= 7; i++) {
                const u = i / 7;
                const x = sgn * (0.04 + 0.16 * u) * S + Math.sin(u * Math.PI * 2.0 + phaseOffset) * L.curlAmp * 0.55;
                const y = -0.06 * S * u + Math.pow(u, 1.8) * L.curlLift * 0.58 + (rand() - 0.5) * 0.004 * S;
                const z = -0.014 * S + u * tLen;
                tPts.push([x, y, z]);
                tRad.push(L.rTendrilBase + (L.rTendrilTip - L.rTendrilBase) * u);
            }
            const tRig = makeSkinnedTube(`tendril_whip_${side}`, tPts, tRad, matSkin, {
                boneCount: 3, bonePrefix: `tendril_${side}`, parent: tPivot, pinRoot: true,
                tubularSeg: 18, radialSeg: 8, profile: 'round', normalHint: [0, 1, 0]
            });
            const tTip = makeMesh(`tendril_tip_${side}`, makeSmoothBlob(0.015 * S, {
                wSeg: 10, hSeg: 8, amp: 0.04, scaleX: 0.85, scaleY: 0.90, scaleZ: 1.45, seed: side === 'l' ? 61 : 62
            }), matCore, false);
            tTip.position.set(...tRig.tipLocalPos);
            tRig.tipBone.add(tTip);
        }
    }

    if (tendrilPairs >= 2) {
        for (const [side, sgn] of [['l', -1], ['r', 1]]) {
            const rootPos = [sgn * 0.072 * S, 0.052 * S, 0.022 * S];
            const cSocket = makeMesh(`cilia_socket_${side}`, makeLatheProfile([
                [0, -0.008 * S], [0.020 * S, -0.008 * S], [0.022 * S, 0.004 * S], [0.016 * S, 0.012 * S], [0, 0.012 * S]
            ], 10), matChitin);
            cSocket.rotation.x = Math.PI * 0.42;
            cSocket.rotation.z = -sgn * 0.48;
            cSocket.position.set(...rootPos);
            hubBone.add(cSocket);

            const cPivot = makeBonePivot(`cilia_${side}_pivot`, hubBone, rootPos, {
                role: 'flagella_cilia', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
                limitsDeg: { x: [-12, 36], y: [-30, 30], z: [-28, 28] }
            });
            const cLen = L.tailLen * 0.46;
            const cPts = [];
            const cRad = [];
            for (let i = 0; i <= 5; i++) {
                const u = i / 5;
                const x = sgn * (0.04 + 0.19 * Math.sin(u * Math.PI * 0.65)) * S;
                const y = (0.04 + 0.14 * u) * S + Math.sin(u * Math.PI * 1.4) * L.curlAmp * 0.35;
                const z = -0.012 * S + u * cLen;
                cPts.push([x, y, z]);
                cRad.push(L.rCiliaBase + (L.rCiliaTip - L.rCiliaBase) * u);
            }
            const cRig = makeSkinnedTube(`cilia_whip_${side}`, cPts, cRad, matSkin, {
                boneCount: 2, bonePrefix: `cilia_${side}`, parent: cPivot, pinRoot: true,
                tubularSeg: 14, radialSeg: 7, profile: 'round', normalHint: [0, 1, 0]
            });
            const cTip = makeMesh(`cilia_tip_${side}`, makeFaceted(new THREE.OctahedronGeometry(0.012 * S, 0)), matCore, false);
            cTip.position.set(...cRig.tipLocalPos);
            cRig.tipBone.add(cTip);
        }
    }

    // ---- 4. Standard Sockets & Analytical Colliders ----
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'cape_gear' });
    addSocket('vfx_trail_tip', tailRig.tipBone, tailRig.tipLocalPos, [0, 0, 0], { accepts: ['vfx_trail'] });

    addCollider({
        name: 'col_basal_hub', type: 'box', parentNode: hubBone,
        center: [0, 0, 0], halfExtents: [L.hubW * 0.56, L.hubH * 0.54, L.hubD * 0.72], layer: 'equipment'
    });
    if (tailRig.bones[1]) {
        addCollider({
            name: 'col_tail_mid', type: 'capsule', parentNode: tailRig.bones[1],
            center: [0, 0, L.tailLen * 0.18], radius: L.rWhipBase * 1.25, height: L.tailLen * 0.42, axis: 'z', layer: 'equipment'
        });
    }
    addCollider({
        name: 'col_tail_tip', type: 'sphere', parentNode: tailRig.tipBone,
        center: tailRig.tipLocalPos, radius: 0.065 * S, layer: 'equipment'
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
            hubClearanceZ: Number(L.hubZ.toFixed(4))
        }
    });
}