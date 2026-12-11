// Asset: prehensile_tail | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Articulated wearable prehensile tail with lumbar clasp harness, asymmetric pouch/charm, 4-bone skinned S-curl, segmented armor bands, and grasping tip pincers.
export const meta = {
    id: 'prehensile_tail',
    name: 'Prehensile Tail',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'aquatic_flyer',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_back', 'prehensile_grip', 'articulated_tail'],
    sceneTags: ['tail', 'prehensile', 'wearable', 'back_mount', 'fantasy', 'agile'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'forest_monkey', options: ['forest_monkey', 'crimson_imp', 'neon_cyber'] },
        fitClearance: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.2, step: 0.05 },
        tailLength: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.35, step: 0.1 },
        foldAmount: { type: 'number', group: 'state', default: 0.25, min: 0.0, max: 1.0, step: 0.25 },
        hasArmorBands: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Forest Agile Sweep', values: { colorway: 'forest_monkey', fitClearance: 1.0, tailLength: 1.0, foldAmount: 0.25, hasArmorBands: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Coiled', values: { colorway: 'forest_monkey', fitClearance: 0.95, tailLength: 0.75, foldAmount: 0.75, hasArmorBands: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Cyber Whip', values: { colorway: 'neon_cyber', fitClearance: 1.15, tailLength: 1.35, foldAmount: 0.0, hasArmorBands: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Crimson Night Hook', values: { colorway: 'crimson_imp', fitClearance: 1.05, tailLength: 1.1, foldAmount: 0.5, hasArmorBands: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Tight Prehensile Coil', values: { colorway: 'crimson_imp', fitClearance: 1.0, tailLength: 1.2, foldAmount: 1.0, hasArmorBands: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['scout_utility_belt', 'beastkin_ear_headband', 'alchemist_hip_pouch', 'grappling_hook_gauntlet'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, lodSeg, strictLayout,
        makeGroup, makeOffsetGroup, mountPivotAtLocal, registerJoint,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeCurvedPatch, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, makeSkinnedTube,
        inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['forest_monkey', 'crimson_imp', 'neon_cyber'], 'forest_monkey');
    const fitClearance = clamp(options.fitClearance, 0.9, 1.2, 1.0);
    const tailLength = clamp(options.tailLength, 0.75, 1.35, 1.0);
    const foldAmount = clamp(options.foldAmount, 0.0, 1.0, 0.25);
    const hasArmorBands = options.hasArmorBands !== undefined ? Boolean(options.hasArmorBands) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, fitClearance, tailLength, foldAmount, hasArmorBands, nightMode, scale: S });

    const PALETTES = {
        forest_monkey: { body: '#8C5332', belly: '#E8CFA6', leather: '#5A3A22', metal: '#D4A24C', accent: '#3B8C5A', core: '#FF9E2C' },
        crimson_imp: { body: '#A82838', belly: '#433846', leather: '#3A282D', metal: '#4A525E', accent: '#C93B4B', core: '#FF3B6B' },
        neon_cyber: { body: '#424B58', belly: '#8C98A8', leather: '#2B313B', metal: '#B8C4D0', accent: '#2F6FD6', core: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.forest_monkey;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('cape_gear', {
        fitClearance,
        buildWidth: roleProfile.hostBuildWidth,
        pauldronsTier: roleProfile.recommendedPauldronsTier
    });

    const L = strictLayout({
        S,
        hubZ: Math.max(0.048 * S, (clr.backClearZ || 0.05) * S * fitClearance),
        padW: 0.20 * S * fitClearance,
        padH: 0.14 * S,
        padD: 0.042 * S,
        wingW: 0.115 * S * fitClearance,
        wingH: 0.072 * S,
        tailLen: 1.08 * S * tailLength,
        rTailRoot: 0.044 * S,
        rTailTip: 0.015 * S,
        rCollar: 0.056 * S,
        rRivet: 0.0085 * S,
        hasArmorBands
    });

    const matBody = makeMat('mat_tail_body', 'primary_surface', {
        color: pal.body, roughness: 0.66, metalness: 0.04, microKind: 'hide_wrinkle'
    });
    const matBelly = makeMat('mat_tail_belly', 'organic_skin', {
        color: pal.belly, roughness: 0.48, metalness: 0.03, microKind: 'leather'
    });
    const matLeather = makeMat('mat_harness_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.76, metalness: 0.04, microKind: 'leather'
    });
    const matMetal = makeMat('mat_metal_hardware', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matCloth = makeMat('mat_accent_cloth', 'cloth_accent', {
        color: pal.accent, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matCore = makeMat('mat_core_gem', 'emissive_core', {
        color: pal.core, roughness: 0.12, metalness: 0.12,
        emissive: pal.core, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: pal.core, dayEmissiveIntensity: 0.22,
        nightEmissive: pal.core, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matEmblem = makeCanvasDecal('mat_harness_emblem', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.44;
        ctx.fillStyle = '#2B2420';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.metal;
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.88, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = pal.core;
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        for (let i = 0; i <= 28; i++) {
            const a = (i / 28) * Math.PI * 2.4;
            const sr = r * (0.14 + 0.54 * (i / 28));
            const px = cx + Math.cos(a) * sr;
            const py = cy + Math.sin(a) * sr;
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
        }
        ctx.stroke();
        ctx.fillStyle = '#FFF6E5';
        ctx.font = `bold ${Math.round(w * 0.14)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('GRIP', cx, cy + r * 0.52, w * 0.55);
    }, { size: 256, clipCircle: true, roughness: 0.42, metalness: 0.20, nightEmissive: pal.core, nightEmissiveIntensity: 0.35 });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.forest_monkey;
        if (matByName.mat_tail_body) matByName.mat_tail_body.color.set(p.body);
        if (matByName.mat_tail_belly) matByName.mat_tail_belly.color.set(p.belly);
        if (matByName.mat_harness_leather) matByName.mat_harness_leather.color.set(p.leather);
        if (matByName.mat_metal_hardware) matByName.mat_metal_hardware.color.set(p.metal);
        if (matByName.mat_accent_cloth) matByName.mat_accent_cloth.color.set(p.accent);
        if (matByName.mat_core_gem) {
            matByName.mat_core_gem.color.set(p.core);
            setDayEmissive(matByName.mat_core_gem, p.core, 0.22);
            setNightEmissive(matByName.mat_core_gem, p.core, 1.45);
        }
    });

    // ---- 1. Lumbar Harness Hub (Mounts flush at z=0, extends outward +Z) ----
    const hubPivot = markNamedPart(mountPivotAtLocal('harness_hub_pivot', animGroup, [0, 0, L.hubZ], {
        role: 'tail_harness_hub', kind: 'rigid_pivot', order: 'YXZ', axes: ['x', 'y'], limitsDeg: { x: [-6, 12], y: [-12, 12] }
    }));

    const backPad = markNamedPart(makeMesh(
        'harness_back_pad',
        makeRoundedBox(L.padW, L.padH, L.padD, 0.014 * S, 2, 2.4),
        matLeather
    ));
    hubPivot.add(backPad);

    const mountDepth = Math.max(0.022 * S, L.hubZ - L.padD * 0.35);
    const mountPlate = makeMesh(
        'harness_mount_plate',
        makeRoundedBox(L.padW * 0.78, L.padH * 0.76, mountDepth, 0.008 * S, 2, 2.3),
        matMetal
    );
    mountPlate.position.set(0, 0, -L.hubZ + mountDepth * 0.5);
    hubPivot.add(mountPlate);

    mountSurfaceDecal('harness_emblem_decal', backPad, matEmblem, [0.052 * S, 0.052 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', offsetUV: [0, 0.040 * S]
    });

    // Side belt wings & buckles (-X left, +X right in back_mount space)
    for (const [idx, sgn] of [-1, 1].entries()) {
        const tag = idx === 0 ? 'l' : 'r';
        const wing = makeMesh(
            `harness_belt_wing_${tag}`,
            makeCurvedPatch(L.wingW, L.wingH, 0.018 * S, 0.024 * S, 0.006 * S, { segX: 6, segY: 4 }),
            matLeather
        );
        wing.position.set(sgn * (L.padW * 0.45 + L.wingW * 0.38), -0.008 * S, -0.016 * S);
        wing.rotation.y = -sgn * 0.42;
        hubPivot.add(wing);

        const buckle = makeMesh(
            `harness_buckle_${tag}`,
            makeRoundedBox(0.030 * S, L.wingH * 1.06, 0.024 * S, 0.006 * S, 2, 2.3),
            matMetal
        );
        buckle.position.set(sgn * (L.padW * 0.46), -0.008 * S, 0.004 * S);
        buckle.rotation.y = -sgn * 0.22;
        hubPivot.add(buckle);

        const strapLoop = makeMesh(
            `harness_strap_loop_${tag}`,
            makeRoundedBox(0.022 * S, L.wingH * 1.14, 0.026 * S, 0.005 * S, 2, 2.3),
            matCloth
        );
        strapLoop.position.set(sgn * (L.padW * 0.62), -0.008 * S, -0.008 * S);
        strapLoop.rotation.y = -sgn * 0.36;
        hubPivot.add(strapLoop);
    }

    // Corner rivets on lumbar pad
    const rivetGeo = new THREE.CylinderGeometry(L.rRivet, L.rRivet * 1.1, 0.014 * S, 8);
    rivetGeo.rotateX(Math.PI * 0.5);
    const rivetCoords = [
        [-L.padW * 0.36, L.padH * 0.32],
        [L.padW * 0.36, L.padH * 0.32],
        [-L.padW * 0.36, -L.padH * 0.32],
        [L.padW * 0.36, -L.padH * 0.32]
    ];
    for (let i = 0; i < rivetCoords.length; i++) {
        const rv = makeMesh(`harness_rivet_${i + 1}`, rivetGeo, matMetal);
        rv.position.set(rivetCoords[i][0], rivetCoords[i][1], L.padD * 0.46);
        hubPivot.add(rv);
    }

    // Hero Asymmetry: Utility Pouch on -X flank + Braided Charm Tag on +X flank
    const pouchBody = makeMesh('harness_pouch_body', makeRoundedBox(0.064 * S, 0.072 * S, 0.044 * S, 0.012 * S, 2, 2.4), matCloth);
    pouchBody.position.set(-L.padW * 0.64, -0.032 * S, 0.012 * S);
    pouchBody.rotation.set(0.06, 0.28, -0.08);
    const pouchFlap = makeMesh('harness_pouch_flap', makeRoundedBox(0.068 * S, 0.030 * S, 0.048 * S, 0.009 * S, 2, 2.4), matLeather);
    pouchFlap.position.set(-L.padW * 0.64, -0.002 * S, 0.015 * S);
    pouchFlap.rotation.set(0.06, 0.28, -0.08);
    const pouchClasp = makeMesh('harness_pouch_clasp', makeRoundedBox(0.016 * S, 0.020 * S, 0.012 * S, 0.004 * S, 2, 2.2), matMetal);
    pouchClasp.position.set(-L.padW * 0.65, -0.018 * S, 0.038 * S);
    pouchClasp.rotation.set(0.06, 0.28, -0.08);
    hubPivot.add(pouchBody, pouchFlap, pouchClasp);

    const charmRing = makeMesh('harness_charm_ring', new THREE.TorusGeometry(0.016 * S, 0.0045 * S, 6, 12), matMetal);
    charmRing.position.set(L.padW * 0.62, -0.046 * S, 0.008 * S);
    charmRing.rotation.set(0.2, -0.35, 0.12);
    const charmTag = makeMesh('harness_charm_tag', makeFaceted(new THREE.OctahedronGeometry(0.020 * S, 0)), matCore, false);
    charmTag.position.set(L.padW * 0.64, -0.072 * S, 0.012 * S);
    charmTag.scale.set(0.75, 1.35, 0.55);
    hubPivot.add(charmRing, charmTag);

    // Sculpted Tail-Root Socket Collar (watertight lathe rotated +Y -> +Z)
    const collarProfile = [
        [0, -0.020 * S],
        [L.rCollar * 1.15, -0.020 * S],
        [L.rCollar * 1.18, 0.004 * S],
        [L.rCollar * 1.04, 0.024 * S],
        [L.rCollar * 0.90, 0.048 * S],
        [L.rCollar * 0.80, 0.056 * S],
        [0, 0.056 * S]
    ];
    const collarGeo = makeLatheProfile(collarProfile, lodSeg(16, 10), null, 38);
    collarGeo.rotateX(Math.PI * 0.5);
    const rootCollar = markNamedPart(makeMesh('tail_root_collar', collarGeo, matMetal));
    rootCollar.position.set(0, -0.016 * S, L.padD * 0.35);
    hubPivot.add(rootCollar);

    const flangeGeo = makeLatheProfile([
        [0, 0], [L.rCollar * 0.98, 0], [L.rCollar * 1.05, 0.012 * S], [L.rCollar * 0.94, 0.022 * S], [0, 0.022 * S]
    ], lodSeg(14, 8), null, 36);
    flangeGeo.rotateX(Math.PI * 0.5);
    const rootFlange = makeMesh('tail_root_flange', flangeGeo, matLeather);
    rootFlange.position.set(0, -0.016 * S, L.padD * 0.35 + 0.032 * S);
    hubPivot.add(rootFlange);

    // Dorsal Core Energy Node on Harness Crest
    const coreBezel = makeMesh('harness_core_bezel', makeRoundedBox(0.052 * S, 0.042 * S, 0.036 * S, 0.010 * S, 2, 2.4), matMetal);
    coreBezel.position.set(0, L.padH * 0.48, 0.010 * S);
    hubPivot.add(coreBezel);

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', hubPivot, [0, L.padH * 0.48, 0.026 * S], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 16, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreGem = makeMesh('harness_core_gem', makeFaceted(new THREE.OctahedronGeometry(0.020 * S, 0)), matCore, false);
    coreGem.scale.set(1.0, 1.0, 0.65);
    corePivot.add(coreGem);

    // ---- 2. Skinned 4-Bone Prehensile Tail Chain ----
    const tailPivot = markNamedPart(mountPivotAtLocal('tail_pivot', hubPivot, [0, -0.016 * S, L.padD * 0.35 + 0.038 * S], {
        role: 'tail_root', kind: 'rigid_pivot', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-12, 65], y: [-60, 60], z: [-35, 35] }
    }));

    const steps = 11;
    const tailPts = [];
    const tailRadii = [];
    tailPts.push([0, 0, -0.032 * S]);
    tailRadii.push(L.rTailRoot * 0.96);
    tailPts.push([0, -0.002 * S, 0.045 * S]);
    tailRadii.push(L.rTailRoot);

    const segStep = (L.tailLen - 0.045 * S) / (steps - 1);
    let curY = -0.002 * S;
    let curZ = 0.045 * S;
    for (let i = 1; i < steps; i++) {
        const u = i / (steps - 1);
        const thetaBase = -0.20 + 0.88 * Math.sin(u * Math.PI * 0.82);
        const thetaCurl = foldAmount * Math.pow(u, 1.55) * Math.PI * 1.48;
        const theta = thetaBase + thetaCurl;
        curZ += Math.cos(theta) * segStep;
        curY += Math.sin(theta) * segStep;
        const curX = Math.sin(u * Math.PI * 1.25) * 0.042 * S * (1.0 - 0.55 * foldAmount);
        tailPts.push([curX, curY, curZ]);
        const rTaper = L.rTailRoot * Math.pow(1 - u, 0.65) + L.rTailTip * u;
        tailRadii.push(Math.max(L.rTailTip, rTaper));
    }

    const tailRes = makeSkinnedTube('tail_body', tailPts, tailRadii, matBody, {
        boneCount: 4,
        bonePrefix: 'tail',
        parent: tailPivot,
        pinRoot: true,
        tubularSeg: lodSeg(28, 14),
        radialSeg: lodSeg(14, 8),
        profile: 'round'
    });

    const boneLimitTable = [
        { x: [-12, 48], y: [-45, 45], z: [-25, 25] },
        { x: [-25, 65], y: [-50, 50], z: [-28, 28] },
        { x: [-35, 80], y: [-55, 55], z: [-32, 32] },
        { x: [-45, 95], y: [-60, 60], z: [-35, 35] }
    ];
    for (let i = 0; i < tailRes.bones.length; i++) {
        markNamedPart(registerJoint(tailRes.bones[i], {
            role: 'tail_chain', kind: 'skinned_bone', order: 'XYZ',
            axes: ['x', 'y', 'z'], limitsDeg: boneLimitTable[i] || boneLimitTable[3]
        }));
    }

    // ---- 3. Secondary & Tertiary Detail Along Tail Bones ----
    const zUnit = new THREE.Vector3(0, 0, 1);
    const tmpDir = new THREE.Vector3();
    for (let i = 0; i < tailRes.bones.length - 1; i++) {
        const bone = tailRes.bones[i];
        const nextPos = tailRes.bones[i + 1].position;
        const segLen = nextPos.length();
        const rSeg = L.rTailRoot * (1 - i * 0.20);

        const segFrame = makeGroup(`tail_seg_frame_${i + 1}`);
        segFrame.position.copy(nextPos).multiplyScalar(0.5);
        tmpDir.copy(nextPos).normalize();
        segFrame.quaternion.setFromUnitVectors(zUnit, tmpDir);
        bone.add(segFrame);

        // Tactile ventral grip pad along underside for prehensile traction
        const gripPad = makeMesh(
            `tail_ventral_grip_${i + 1}`,
            makeRoundedBox(rSeg * 1.15, rSeg * 0.42, segLen * 0.62, 0.005 * S, 2, 2.3),
            matBelly
        );
        gripPad.position.set(0, -rSeg * 0.78, 0);
        segFrame.add(gripPad);

        if (L.hasArmorBands) {
            const bandGeo = makeLatheProfile([
                [0, -0.014 * S],
                [rSeg * 1.16, -0.014 * S],
                [rSeg * 1.24, 0],
                [rSeg * 1.16, 0.014 * S],
                [0, 0.014 * S]
            ], lodSeg(12, 8), null, 38);
            bandGeo.rotateX(Math.PI * 0.5);
            const bandRing = makeMesh(`tail_armor_ring_${i + 1}`, bandGeo, matMetal);
            segFrame.add(bandRing);

            const scute = makeMesh(
                `tail_dorsal_scute_${i + 1}`,
                makeRoundedBox(rSeg * 0.95, rSeg * 0.52, segLen * 0.42, 0.006 * S, 2, 2.4, 0.78),
                matCloth
            );
            scute.position.set(0, rSeg * 0.88, 0);
            segFrame.add(scute);

            for (const sgn of [-1, 1]) {
                const sideStud = makeMesh(`tail_band_stud_${i + 1}_${sgn < 0 ? 'l' : 'r'}`, rivetGeo, matMetal);
                sideStud.position.set(sgn * rSeg * 1.16, 0, 0);
                sideStud.rotation.y = sgn * Math.PI * 0.5;
                segFrame.add(sideStud);
            }
        }
    }

    // ---- 4. Articulated Prehensile Tip Assembly & Grip Socket ----
    const tipPivot = markNamedPart(mountPivotAtLocal('tail_tip_pivot', tailRes.tipBone, tailRes.tipLocalPos, {
        role: 'tail_tip', kind: 'rigid_pivot', order: 'XYZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-45, 55], y: [-50, 50], z: [-30, 30] }
    }));
    const tipOffset = makeOffsetGroup(tipPivot, 'tail_tip_align_offset');
    const tipDir = new THREE.Vector3(tailRes.tipTangent[0], tailRes.tipTangent[1], tailRes.tipTangent[2]).normalize();
    tipOffset.quaternion.setFromUnitVectors(zUnit, tipDir);

    const tipCollarGeo = makeLatheProfile([
        [0, -0.018 * S],
        [L.rTailTip * 1.38, -0.018 * S],
        [L.rTailTip * 1.55, 0.004 * S],
        [L.rTailTip * 1.28, 0.020 * S],
        [0, 0.020 * S]
    ], lodSeg(12, 8), null, 38);
    tipCollarGeo.rotateX(Math.PI * 0.5);
    tipOffset.add(makeMesh('tail_tip_collar', tipCollarGeo, matMetal));

    const spadePts = [
        [0, -0.012 * S],
        [0.042 * S, 0.022 * S],
        [0.032 * S, 0.068 * S],
        [0, 0.110 * S],
        [-0.032 * S, 0.068 * S],
        [-0.042 * S, 0.022 * S]
    ];
    const spadeGeo = makeBeveledExtrude(spadePts, 0.018 * S, 0.005 * S, { axis: 'y', bevelSegments: 2 });
    spadeGeo.rotateX(Math.PI * 0.5);
    const tipSpade = markNamedPart(makeMesh('tail_tip_spade', spadeGeo, matBelly));
    tipSpade.position.set(0, 0.004 * S, 0.010 * S);
    tipOffset.add(tipSpade);

    const tipGem = makeMesh('tail_tip_gem', makeFaceted(new THREE.OctahedronGeometry(0.014 * S, 0)), matCore, false);
    tipGem.position.set(0, 0.016 * S, 0.046 * S);
    tipGem.scale.set(0.85, 0.55, 1.35);
    tipOffset.add(tipGem);

    // Twin articulated prehensile pincer/grip digits at the tip
    for (const [idx, sgn] of [-1, 1].entries()) {
        const tag = idx === 0 ? 'l' : 'r';
        const clawPivot = markNamedPart(mountPivotAtLocal(`tail_claw_${tag}_pivot`, tipOffset, [sgn * 0.020 * S, -0.008 * S, 0.014 * S], {
            role: 'prehensile_claw', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: idx === 0 ? [-35, 18] : [-18, 35] }
        }));
        const clawOffset = makeOffsetGroup(clawPivot, `tail_claw_${tag}_offset`, [0, sgn * 0.22, 0]);
        const clawMesh = makeMesh(
            `tail_claw_${tag}_mesh`,
            makeRoundedBox(0.014 * S, 0.016 * S, 0.068 * S, 0.004 * S, 2, 2.3, 0.65),
            matMetal
        );
        clawMesh.position.set(0, 0, 0.030 * S);
        clawOffset.add(clawMesh);
    }

    // ---- 5. Standard Sockets & Analytical Colliders ----
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'cape_gear' });
    addSocket('tail_tip_grip', tipOffset, [0, -0.006 * S, 0.064 * S], [0, 0, 0], {
        accepts: ['pickup', 'prop_small', 'weapon_melee']
    });

    addCollider({
        name: 'col_tail_harness', type: 'box', parentNode: hubPivot,
        center: [0, 0, 0], halfExtents: [L.padW * 0.65, L.padH * 0.55, 0.055 * S], layer: 'equipment'
    });
    addCollider({
        name: 'col_tail_mid', type: 'sphere', parentNode: tailRes.bones[1],
        center: [0, 0, 0.08 * S], radius: 0.085 * S, layer: 'equipment'
    });
    addCollider({
        name: 'col_tail_tip', type: 'sphere', parentNode: tipPivot,
        center: [0, 0, 0.04 * S], radius: 0.065 * S, layer: 'equipment'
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
            tailLength: Number(L.tailLen.toFixed(4))
        }
    });
}