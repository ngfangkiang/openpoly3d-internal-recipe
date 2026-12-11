// Asset: flagella_tail_appendage | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Rig: aquatic_flyer | Pivot: attach-point | Back-mount articulated bioluminescent flagella tail
export const meta = {
    id: 'flagella_tail_appendage',
    name: 'Flagella Tail Appendage',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'aquatic_flyer',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_back', 'articulated_tail'],
    sceneTags: ['tail', 'flagella', 'appendage', 'wearable', 'bioluminescent', 'back_mount'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'abyssal_cyan', options: ['abyssal_cyan', 'crimson_spore', 'gilded_amber'] },
        fitClearance: { type: 'number', group: 'proportion', default: 1.0, min: 0.95, max: 1.2, step: 0.05 },
        tailLength: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.3, step: 0.1 },
        tendrilCount: { type: 'number', group: 'structure', default: 3, min: 1, max: 3, step: 1 },
        curlAmount: { type: 'number', group: 'state', default: 0.2, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Abyssal Triad', values: { colorway: 'abyssal_cyan', fitClearance: 1.0, tailLength: 1.0, tendrilCount: 3, curlAmount: 0.2, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Coiled Solo Whip', values: { colorway: 'abyssal_cyan', fitClearance: 0.95, tailLength: 0.8, tendrilCount: 1, curlAmount: 0.8, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Gilded Lash', values: { colorway: 'gilded_amber', fitClearance: 1.15, tailLength: 1.3, tendrilCount: 3, curlAmount: 0.0, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Night Spore Glow', values: { colorway: 'crimson_spore', fitClearance: 1.05, tailLength: 1.1, tendrilCount: 3, curlAmount: 0.4, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Asymmetric Twin', values: { colorway: 'crimson_spore', fitClearance: 1.0, tailLength: 1.2, tendrilCount: 2, curlAmount: 0.6, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['golden_vinyl_ranger', 'abyssal_diver_helm', 'biolum_back_fins', 'deep_sea_trident'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, strictLayout,
        makeMat, makeMesh, makeBonePivot, makeRoundedBox, makeTaperedTube, makeLatheProfile,
        makeSmoothBlob, makeFaceted, makeBeveledExtrude, makeSkinnedTube,
        makeCanvasDecal, mountSurfaceDecal, inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['abyssal_cyan', 'crimson_spore', 'gilded_amber'], 'abyssal_cyan');
    const fitClearance = clamp(options.fitClearance, 0.95, 1.2, 1.0);
    const tailLength = clamp(options.tailLength, 0.8, 1.3, 1.0);
    const tendrilCount = clampInt(options.tendrilCount, 1, 3, 3);
    const curlAmount = clamp(options.curlAmount, 0.0, 1.0, 0.2);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, fitClearance, tailLength, tendrilCount, curlAmount, nightMode, scale: S });

    const PALETTES = {
        abyssal_cyan: { skin: '#2B6E7F', chitin: '#1E4654', leather: '#3A414A', metal: '#B8C4D0', fin: '#56C2C9', core: '#00E5FF' },
        crimson_spore: { skin: '#8C2D42', chitin: '#541E2B', leather: '#422B34', metal: '#D4A24C', fin: '#E06D7A', core: '#FF3B6B' },
        gilded_amber: { skin: '#3B7A57', chitin: '#244F38', leather: '#5A3A22', metal: '#D4A24C', fin: '#E2C285', core: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.abyssal_cyan;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('cape_gear', { fitClearance, buildWidth: roleProfile.hostBuildWidth, pauldronsTier: roleProfile.recommendedPauldronsTier });

    const L = strictLayout({
        S,
        hubZ: Math.max(0.052 * S, (clr.backClearZ || 0.05) * S),
        hubY: -0.02 * S,
        hubW: 0.21 * S,
        hubH: 0.26 * S,
        hubD: 0.064 * S,
        tailLen: 0.92 * S * tailLength,
        sideLen: 0.64 * S * tailLength,
        rRoot: 0.054 * S,
        rMid: 0.028 * S,
        rTip: 0.009 * S,
        rSideRoot: 0.028 * S,
        rSideTip: 0.006 * S,
        tendrilCount,
        curlAmount
    });

    const matLeather = makeMat('mat_harness_leather', 'secondary_trim', { color: pal.leather, roughness: 0.76, metalness: 0.04, microKind: 'leather' });
    const matSkin = makeMat('mat_flagella_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.05, microKind: 'scales' });
    const matChitin = makeMat('mat_chitin_plate', 'primary_surface', { color: pal.chitin, roughness: 0.36, metalness: 0.14, microKind: 'horn_bone' });
    const matMetal = makeMat('mat_hardware_metal', 'metal_hardware', { color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
    const matFin = makeMat('mat_fin_membrane', 'cloth_accent', { color: pal.fin, roughness: 0.48, metalness: 0.04, microKind: 'cloth_fold' });
    const matCore = makeMat('mat_biolum_core', 'emissive_core', {
        color: pal.core, roughness: 0.12, metalness: 0.12,
        emissive: pal.core, emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: pal.core, dayEmissiveIntensity: 0.25,
        nightEmissive: pal.core, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matEmblem = makeCanvasDecal('mat_flagella_emblem', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.42;
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#18242C';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.metal;
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.88, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = pal.core;
        ctx.lineWidth = w * 0.04;
        for (let i = 0; i < 3; i++) {
            const ang = -Math.PI * 0.5 + (i - 1) * 0.55;
            ctx.beginPath();
            ctx.moveTo(cx, cy + r * 0.35);
            ctx.quadraticCurveTo(cx + Math.sin(ang) * r * 0.45, cy - r * 0.05, cx + Math.sin(ang) * r * 0.38, cy - r * 0.52);
            ctx.stroke();
        }
        ctx.fillStyle = pal.core;
        ctx.beginPath();
        ctx.arc(cx, cy + r * 0.34, r * 0.14, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.32, metalness: 0.22, nightEmissive: pal.core, nightEmissiveIntensity: 0.45 });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.abyssal_cyan;
        if (matByName.mat_harness_leather) matByName.mat_harness_leather.color.set(p.leather);
        if (matByName.mat_flagella_skin) matByName.mat_flagella_skin.color.set(p.skin);
        if (matByName.mat_chitin_plate) matByName.mat_chitin_plate.color.set(p.chitin);
        if (matByName.mat_hardware_metal) matByName.mat_hardware_metal.color.set(p.metal);
        if (matByName.mat_fin_membrane) matByName.mat_fin_membrane.color.set(p.fin);
        if (matByName.mat_biolum_core) {
            matByName.mat_biolum_core.color.set(p.core);
            setDayEmissive(matByName.mat_biolum_core, p.core, 0.25);
            setNightEmissive(matByName.mat_biolum_core, p.core, 1.45);
        }
    });

    const hubBone = markNamedPart(makeBonePivot('harness_hub_pivot', animGroup, [0, L.hubY, L.hubZ], {
        role: 'tail_hub', kind: 'skinned_bone', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-8, 12] }
    }));

    const backPad = makeMesh('harness_back_pad', makeRoundedBox(L.hubW * 0.92, L.hubH * 0.94, 0.036 * S, 0.012 * S, 2, 2.4), matLeather);
    backPad.position.set(0, 0, -0.034 * S);
    const carapacePlate = markNamedPart(makeMesh('harness_carapace_plate', makeRoundedBox(L.hubW, L.hubH, L.hubD, 0.018 * S, 2, 2.5, { taper: 0.86 }), matChitin));
    const crestTop = makeMesh('harness_crest_top', makeRoundedBox(L.hubW * 0.52, 0.044 * S, 0.046 * S, 0.012 * S, 2, 2.4), matMetal);
    crestTop.position.set(0, L.hubH * 0.50, 0.012 * S);
    const crestBot = makeMesh('harness_crest_bot', makeRoundedBox(L.hubW * 0.44, 0.040 * S, 0.042 * S, 0.010 * S, 2, 2.4), matChitin);
    crestBot.position.set(0, -L.hubH * 0.50, 0.010 * S);
    hubBone.add(backPad, carapacePlate, crestTop, crestBot);

    mountSurfaceDecal('harness_emblem_decal', carapacePlate, matEmblem, [0.068 * S, 0.068 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, offsetUV: [0, 0.070 * S], conformToSurface: 'auto', parent: hubBone
    });

    for (const [tag, sgn] of [['l', -1], ['r', 1]]) {
        const strapPts = [
            [sgn * L.hubW * 0.42, 0.03 * S, -0.018 * S],
            [sgn * (L.hubW * 0.62 * fitClearance), 0.01 * S, -0.036 * S],
            [sgn * (L.hubW * 0.56 * fitClearance), -0.03 * S, -L.hubZ + 0.008 * S]
        ];
        hubBone.add(makeMesh(`harness_strap_${tag}`, makeTaperedTube(strapPts, [0.018 * S, 0.016 * S, 0.014 * S], 10, 8, { profile: 'strap', aspect: 0.45 }), matLeather));
        const buckle = makeMesh(`harness_buckle_${tag}`, makeRoundedBox(0.034 * S, 0.044 * S, 0.026 * S, 0.008 * S, 2, 2.4), matMetal);
        buckle.position.set(sgn * L.hubW * 0.46, 0.024 * S, -0.004 * S);
        hubBone.add(buckle);

        const rivetTop = makeMesh(`harness_rivet_top_${tag}`, makeSmoothBlob(0.011 * S, { wSeg: 8, hSeg: 6, amp: 0 }), matMetal);
        rivetTop.position.set(sgn * L.hubW * 0.34, L.hubH * 0.32, L.hubD * 0.46);
        const rivetBot = makeMesh(`harness_rivet_bot_${tag}`, makeSmoothBlob(0.011 * S, { wSeg: 8, hSeg: 6, amp: 0 }), matMetal);
        rivetBot.position.set(sgn * L.hubW * 0.32, -L.hubH * 0.32, L.hubD * 0.44);
        hubBone.add(rivetTop, rivetBot);
    }

    const corePivot = markNamedPart(makeBonePivot('core_pivot', hubBone, [0, 0.006 * S, L.hubD * 0.52], {
        role: 'energy_core', kind: 'skinned_bone', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 16, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const bezelGeo = makeLatheProfile([
        [0, -0.012 * S], [0.034 * S, -0.012 * S], [0.038 * S, 0.0], [0.030 * S, 0.012 * S], [0, 0.010 * S]
    ], 14);
    bezelGeo.rotateX(Math.PI * 0.5);
    const coreBezel = makeMesh('harness_core_bezel', bezelGeo, matMetal);
    const coreGem = makeMesh('harness_core_gem', makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 0)), matCore, false);
    coreGem.position.set(0, 0, 0.010 * S);
    corePivot.add(coreBezel, coreGem);

    const tailPivot = markNamedPart(makeBonePivot('tail_pivot', hubBone, [0, -0.062 * S, L.hubD * 0.42], {
        role: 'tail_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-10, 55], y: [-45, 45], z: [-25, 25] }
    }));

    const calyxGeo = makeLatheProfile([
        [0, -0.018 * S], [0.068 * S, -0.016 * S], [0.074 * S, 0.012 * S],
        [0.062 * S, 0.044 * S], [0.052 * S, 0.058 * S], [0, 0.052 * S]
    ], 14);
    calyxGeo.rotateX(Math.PI * 0.5);
    tailPivot.add(markNamedPart(makeMesh('tail_calyx_collar', calyxGeo, matChitin)));

    const c = L.curlAmount;
    const tl = L.tailLen;
    const mainPts = [
        [0, 0, -0.012 * S],
        [0.012 * S * c, -0.04 * S + 0.03 * S * c, tl * 0.22],
        [-0.028 * S * (0.4 + c), -0.09 * S + 0.14 * S * c, tl * 0.46],
        [0.032 * S * (0.5 + c), -0.04 * S + 0.26 * S * c, tl * 0.70 - 0.10 * tl * c],
        [0.018 * S * c, 0.08 * S + 0.24 * S * c, tl * 0.92 - 0.26 * tl * c],
        [-0.015 * S * c, 0.15 * S + 0.14 * S * c, tl * 1.0 - 0.38 * tl * c]
    ];
    const mainRadii = [L.rRoot, L.rRoot * 0.84, L.rMid * 1.28, L.rMid * 0.92, L.rMid * 0.58, L.rTip];
    const mainTail = makeSkinnedTube('tail_main_tube', mainPts, mainRadii, matSkin, {
        boneCount: 4, bonePrefix: 'tail', parent: tailPivot, pinRoot: true, tubularSeg: 28, radialSeg: 12
    });
    markNamedPart(mainTail.mesh);

    const upVec = new THREE.Vector3(0, 1, 0);
    const finShapePts = [
        [0, 0], [0.052 * S, 0.014 * S], [0.078 * S, 0.044 * S], [0.042 * S, 0.072 * S], [0, 0.084 * S]
    ];

    for (let i = 0; i < 3; i++) {
        const bone = mainTail.bones[i];
        const nextPos = i < 2 ? mainTail.bones[i + 1].position : mainTail.bones[3].position;
        const segDir = new THREE.Vector3().copy(nextPos).normalize();
        const segLen = nextPos.length();
        const rBand = L.rRoot * (0.94 - i * 0.22);

        const plateGeo = makeLatheProfile([
            [0, -0.018 * S], [rBand * 1.16, -0.016 * S], [rBand * 1.24, 0.0],
            [rBand * 1.12, 0.018 * S], [0, 0.016 * S]
        ], 12);
        const plateMesh = makeMesh(`tail_chitin_plate_${i + 1}`, plateGeo, matChitin);
        plateMesh.position.copy(segDir).multiplyScalar(segLen * 0.42);
        plateMesh.quaternion.setFromUnitVectors(upVec, segDir);
        bone.add(plateMesh);

        const nodeMesh = makeMesh(`tail_biolum_node_${i + 1}`, makeSmoothBlob(rBand * 0.42, { wSeg: 8, hSeg: 6, amp: 0.08, scaleZ: 1.3 }), matCore, false);
        nodeMesh.position.copy(segDir).multiplyScalar(segLen * 0.68);
        nodeMesh.position.y += rBand * 0.72;
        bone.add(nodeMesh);

        if (i >= 1) {
            const finGeo = makeBeveledExtrude(finShapePts, 0.010 * S, 0.003 * S, { axis: 'x', bevelSegments: 2 });
            const finMesh = makeMesh(`tail_fin_dorsal_${i}`, finGeo, matFin);
            finMesh.position.copy(segDir).multiplyScalar(segLen * 0.25);
            finMesh.position.y += rBand * 0.55;
            finMesh.scale.setScalar(1.0 - (i - 1) * 0.22);
            bone.add(finMesh);
        }
    }

    const ventralFinGeo = makeBeveledExtrude(finShapePts, 0.009 * S, 0.003 * S, { axis: 'x', bevelSegments: 2 });
    const ventralFin = makeMesh('tail_fin_ventral_1', ventralFinGeo, matFin);
    ventralFin.position.set(0, -L.rMid * 0.65, 0.02 * S);
    ventralFin.rotation.x = Math.PI;
    ventralFin.scale.setScalar(0.75);
    mainTail.bones[2].add(ventralFin);

    const tipDir = new THREE.Vector3(...mainTail.tipTangent).normalize();
    const tipCollarGeo = makeLatheProfile([
        [0, -0.012 * S], [0.022 * S, -0.010 * S], [0.026 * S, 0.008 * S], [0.016 * S, 0.020 * S], [0, 0.018 * S]
    ], 10);
    const tipCollar = makeMesh('tail_tip_collar', tipCollarGeo, matMetal);
    tipCollar.position.set(...mainTail.tipLocalPos);
    tipCollar.quaternion.setFromUnitVectors(upVec, tipDir);
    const tipLure = markNamedPart(makeMesh('tail_tip_lure', makeSmoothBlob(0.026 * S, { wSeg: 10, hSeg: 8, amp: 0.06, scaleY: 1.55 }), matCore, false));
    tipLure.position.set(
        mainTail.tipLocalPos[0] + tipDir.x * 0.026 * S,
        mainTail.tipLocalPos[1] + tipDir.y * 0.026 * S,
        mainTail.tipLocalPos[2] + tipDir.z * 0.026 * S
    );
    tipLure.quaternion.setFromUnitVectors(upVec, tipDir);
    mainTail.tipBone.add(tipCollar, tipLure);

    const sideConfigs = [
        { tag: 'l', sgn: -1, yOff: 0.012 * S, liftY: 0.14 * S, minCount: 2 },
        { tag: 'r', sgn: 1, yOff: -0.022 * S, liftY: 0.06 * S, minCount: 3 }
    ];
    for (const sc of sideConfigs) {
        if (L.tendrilCount < sc.minCount) continue;
        const fPivot = markNamedPart(makeBonePivot(`flagellum_${sc.tag}_pivot`, hubBone, [sc.sgn * 0.076 * S, sc.yOff, L.hubD * 0.36], {
            role: 'secondary_tendril', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
            limitsDeg: { x: [-8, 45], y: sc.sgn < 0 ? [-42, 28] : [-28, 42], z: [-30, 30] }
        }));

        const sockGeo = makeLatheProfile([
            [0, -0.012 * S], [0.036 * S, -0.010 * S], [0.038 * S, 0.014 * S], [0.028 * S, 0.028 * S], [0, 0.024 * S]
        ], 10);
        sockGeo.rotateX(Math.PI * 0.5);
        fPivot.add(makeMesh(`flagellum_socket_${sc.tag}`, sockGeo, matMetal));

        const sl = L.sideLen;
        const sidePts = [
            [0, 0, -0.008 * S],
            [sc.sgn * 0.10 * S, sc.liftY * 0.3 + 0.04 * S * c, sl * 0.28],
            [sc.sgn * (0.18 * S - 0.05 * S * c), sc.liftY * 0.8 + 0.12 * S * c, sl * 0.62 - 0.08 * sl * c],
            [sc.sgn * (0.12 * S - 0.06 * S * c), sc.liftY + 0.18 * S * c, sl * 0.94 - 0.24 * sl * c]
        ];
        const sideRig = makeSkinnedTube(`flagellum_tube_${sc.tag}`, sidePts, [L.rSideRoot, L.rSideRoot * 0.78, L.rSideRoot * 0.48, L.rSideTip], matSkin, {
            boneCount: 3, bonePrefix: `flagellum_${sc.tag}`, parent: fPivot, pinRoot: true, tubularSeg: 20, radialSeg: 10
        });

        const midDir = new THREE.Vector3().copy(sideRig.bones[2].position).normalize();
        const cuffGeo = makeLatheProfile([
            [0, -0.010 * S], [L.rSideRoot * 0.92, -0.008 * S], [L.rSideRoot * 0.98, 0.008 * S], [0, 0.008 * S]
        ], 10);
        const cuffMesh = makeMesh(`flagellum_cuff_${sc.tag}`, cuffGeo, matChitin);
        cuffMesh.position.copy(midDir).multiplyScalar(sideRig.bones[2].position.length() * 0.45);
        cuffMesh.quaternion.setFromUnitVectors(upVec, midDir);
        sideRig.bones[1].add(cuffMesh);

        const sTipDir = new THREE.Vector3(...sideRig.tipTangent).normalize();
        const tipBud = makeMesh(`flagellum_tip_bud_${sc.tag}`, makeSmoothBlob(0.017 * S, { wSeg: 8, hSeg: 6, amp: 0.05, scaleY: 1.4 }), matCore, false);
        tipBud.position.set(
            sideRig.tipLocalPos[0] + sTipDir.x * 0.014 * S,
            sideRig.tipLocalPos[1] + sTipDir.y * 0.014 * S,
            sideRig.tipLocalPos[2] + sTipDir.z * 0.014 * S
        );
        tipBud.quaternion.setFromUnitVectors(upVec, sTipDir);
        sideRig.tipBone.add(tipBud);
    }

    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'cape_gear' });
    addSocket('custom_tip_fx', mainTail.tipBone, mainTail.tipLocalPos, [0, 0, 0], { accepts: ['vfx_trail'] });

    addCollider({ name: 'col_flagella_hub', type: 'box', parentNode: hubBone, center: [0, 0, 0], halfExtents: [L.hubW * 0.56, L.hubH * 0.54, L.hubD * 0.65], layer: 'equipment' });
    addCollider({ name: 'col_flagella_mid', type: 'sphere', parentNode: mainTail.bones[1], center: [0, 0, 0.08 * S], radius: 0.10 * S, layer: 'equipment' });
    addCollider({ name: 'col_flagella_tip', type: 'sphere', parentNode: mainTail.tipBone, center: mainTail.tipLocalPos, radius: 0.08 * S, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked',
        rigMetrics: { tailLength: Number(L.tailLen.toFixed(4)) }
    });
}