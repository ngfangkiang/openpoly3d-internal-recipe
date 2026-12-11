// Asset: spider | Pack: insects_micro | OpenPoly3D V1.0 Recipe
// Archetype: creature_mount | Rig: quadruped_creature (8-leg multiped arthropod)
// Vinyl-Chibi Stylized Orb Spider with 8 articulated legs, 8 glossy eyes, fangs & optional silk orb.

export const meta = {
    id: 'spider',
    name: 'Stylized Orb Spider',
    pack: 'insects_micro',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['creature_multiped', 'articulated_legs', 'venom_fangs'],
    sceneTags: ['spider', 'arachnid', 'insect', 'orb_weaver', 'creature', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_widow', options: ['obsidian_widow', 'forest_orb', 'jade_weaver', 'amber_tarantula'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        abdomenScale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.3, step: 0.05 },
        hasChitinSpines: { type: 'boolean', group: 'structure', default: true },
        hasSilkOrb: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Obsidian Widow', values: { colorway: 'obsidian_widow', accentColor: '', abdomenScale: 1.0, hasChitinSpines: true, hasSilkOrb: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Forest Spiderling', values: { colorway: 'forest_orb', accentColor: '', abdomenScale: 0.82, hasChitinSpines: false, hasSilkOrb: false, nightMode: false, scale: 0.82 } },
        grand_max: { label: 'Brood Tarantula', values: { colorway: 'amber_tarantula', accentColor: '', abdomenScale: 1.28, hasChitinSpines: true, hasSilkOrb: true, nightMode: false, scale: 1.22 } },
        night_or_state: { label: 'Moonlit Jade Weaver', values: { colorway: 'jade_weaver', accentColor: '#00E5FF', abdomenScale: 1.05, hasChitinSpines: true, hasSilkOrb: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Spined Stalker', values: { colorway: 'forest_orb', accentColor: '#FF9E2C', abdomenScale: 0.92, hasChitinSpines: true, hasSilkOrb: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['giant_beetle', 'glowing_cocoon', 'mossy_web_stump', 'forest_mantis'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        createCreatureTorsoSpec, makeConformedSaddlePad, makeCurvedPatch,
        makeSmoothBlob, makeRoundedBox, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, snapToSurface, buildMechanicalLeg,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_widow', 'forest_orb', 'jade_weaver', 'amber_tarantula'], 'obsidian_widow');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const abdomenScale = clamp(options.abdomenScale, 0.8, 1.3, 1.0);
    const hasChitinSpines = options.hasChitinSpines !== undefined ? Boolean(options.hasChitinSpines) : true;
    const hasSilkOrb = options.hasSilkOrb !== undefined ? Boolean(options.hasSilkOrb) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, abdomenScale, hasChitinSpines, hasSilkOrb, nightMode, scale: S });

    const PALETTES = {
        obsidian_widow: { primary: '#2B2838', trim: '#4A3F5C', belly: '#3B3447', band: '#C93B4B', hardware: '#D4A24C', glow: '#FF3B6B' },
        forest_orb: { primary: '#3B5E42', trim: '#5B7D4C', belly: '#8F7B58', band: '#E2A43B', hardware: '#C89B4F', glow: '#9BFF4E' },
        jade_weaver: { primary: '#254D57', trim: '#3D7B80', belly: '#688F8A', band: '#49D5C4', hardware: '#B8C4D0', glow: '#00E5FF' },
        amber_tarantula: { primary: '#6E3F24', trim: '#9C5C33', belly: '#4A2B1B', band: '#E89238', hardware: '#D4A24C', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.obsidian_widow;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        abdomenScale,
        hipY: 0.165 * S,
        cephLen: 0.23 * S,
        cephHalfL: 0.115 * S,
        cephRx: 0.105 * S,
        cephRy: 0.082 * S,
        abdLen: 0.30 * S * abdomenScale,
        abdRx: 0.138 * S * abdomenScale,
        abdRy: 0.122 * S * abdomenScale,
        abdPivotZ: -0.102 * S,
        abdPivotY: 0.012 * S,
        headPivotZ: 0.095 * S,
        headPivotY: 0.008 * S,
        legReach: 0.30 * S,
        kneeLift: 0.125 * S,
        footPadH: 0.012 * S
    });

    const matChitin = makeMat('mat_spider_chitin', 'organic_skin', {
        color: pal.primary, roughness: 0.38, metalness: 0.08,
        microKind: 'scales', aoShadowTint: 'plum_vinyl', airbrushGradient: 0.08
    });
    const matTrim = makeMat('mat_spider_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.54, metalness: 0.05, microKind: 'hide_wrinkle'
    });
    const matBelly = makeMat('mat_spider_belly', 'cloth_accent', {
        color: pal.belly, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matBand = makeMat('mat_spider_band', 'primary_surface', {
        color: pal.band, roughness: 0.42, metalness: 0.06
    });
    const matHardware = makeMat('mat_spider_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.24, metalness: 0.54
    });
    const matFang = makeMat('mat_spider_fang', 'metal_hardware', {
        color: '#20242E', roughness: 0.20, metalness: 0.48
    });
    const matEye = makeMat('mat_spider_eye', 'glass_clear', {
        color: '#11141B', roughness: 0.07, metalness: 0.12
    });
    const matCatchlight = makeMat('mat_spider_catchlight', 'emissive_core', {
        color: '#FFFFFF', roughness: 0.08, emissive: '#FFFFFF', emissiveIntensity: 0.65
    });
    const matSilk = makeMat('mat_spider_silk', 'cloth_accent', {
        color: '#EEF5FB', roughness: 0.72, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGlow = makeMat('mat_spider_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matAbdomenDecal = makeCanvasDecal('mat_spider_abdomen_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.save();
        ctx.fillStyle = pal.band;
        ctx.beginPath();
        ctx.moveTo(cx, cy - h * 0.34);
        ctx.lineTo(cx + w * 0.20, cy - h * 0.12);
        ctx.lineTo(cx + w * 0.07, cy);
        ctx.lineTo(cx + w * 0.24, cy + h * 0.20);
        ctx.lineTo(cx, cy + h * 0.36);
        ctx.lineTo(cx - w * 0.24, cy + h * 0.20);
        ctx.lineTo(cx - w * 0.07, cy);
        ctx.lineTo(cx - w * 0.20, cy - h * 0.12);
        ctx.closePath();
        ctx.fill();

        ctx.strokeStyle = '#FFF6E5';
        ctx.lineWidth = Math.max(4, w * 0.028);
        ctx.stroke();

        ctx.fillStyle = glowHex;
        ctx.beginPath();
        ctx.arc(cx, cy - h * 0.15, w * 0.048, 0, Math.PI * 2);
        ctx.arc(cx, cy + h * 0.17, w * 0.056, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
    }, {
        size: 256, roughness: 0.36, metalness: 0.06, transparent: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.08,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.75, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_widow;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_spider_chitin) matByName.mat_spider_chitin.color.set(p.primary);
        if (matByName.mat_spider_trim) matByName.mat_spider_trim.color.set(p.trim);
        if (matByName.mat_spider_belly) matByName.mat_spider_belly.color.set(p.belly);
        if (matByName.mat_spider_band) matByName.mat_spider_band.color.set(p.band);
        if (matByName.mat_spider_hardware) matByName.mat_spider_hardware.color.set(p.hardware);
        if (matByName.mat_spider_glow) {
            matByName.mat_spider_glow.color.set(g);
            setDayEmissive(matByName.mat_spider_glow, g, 0.22);
            setNightEmissive(matByName.mat_spider_glow, g, 1.45);
        }
        if (matByName.mat_spider_abdomen_decal) {
            setDayEmissive(matByName.mat_spider_abdomen_decal, g, 0.08);
            setNightEmissive(matByName.mat_spider_abdomen_decal, g, 0.75);
        }
    });

    // ---- 1. Root & Cephalothorax (Prosoma) ----
    const bodyPivot = markNamedPart(mountPivotAtLocal('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'rigid_pivot', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-16, 16], y: [-25, 25], z: [-14, 14] }
    }));

    const cephSpec = createCreatureTorsoSpec(L.cephLen, L.cephRx, L.cephRy, 0.94, 0.88, 0.014 * S, {
        dorsalRidge: 0.04, sternalKeel: 0.03, bellyFlat: 0.14
    });
    const cephGeo = cephSpec.makeTorsoGeo({ tubularSeg: 14, radialSeg: 14 });
    const cephMesh = markNamedPart(makeMesh('spider_cephalothorax', cephGeo, matChitin));
    bodyPivot.add(cephMesh);
    cephGeo.dispose();

    const carapaceGeo = makeConformedSaddlePad(cephSpec, -L.cephHalfL * 0.72, L.cephHalfL * 0.76, {
        segZ: 8, segA: 10, spanAngleDeg: 118, thickness: 0.011 * S, clearance: -0.002 * S
    });
    bodyPivot.add(makeMesh('spider_carapace_plate', carapaceGeo, matTrim));
    carapaceGeo.dispose();

    const sMid = cephSpec.evalAtZ(0);
    const sternumGeo = makeCurvedPatch(sMid.rx * 1.32, L.cephLen * 0.68, 0.009 * S, 1 / (sMid.rx * 1.05), 0, { segX: 6, segY: 4, oval: 0.88 });
    const sternumMesh = makeMesh('spider_sternum', sternumGeo, matBelly);
    sternumMesh.rotation.x = Math.PI * 0.5;
    sternumMesh.position.set(0, sMid.botY + 0.003 * S, 0);
    bodyPivot.add(sternumMesh);
    sternumGeo.dispose();

    // Hero Asymmetric Accent: brass silk-charm & band clipped on left-rear carapace rim
    const charmRingGeo = makeLatheProfile([
        [0, -0.008 * S], [0.016 * S, -0.008 * S], [0.018 * S, 0], [0.016 * S, 0.008 * S], [0, 0.008 * S]
    ], 10);
    const charmFrame = cephSpec.evalSurfaceFrameAt(-L.cephHalfL * 0.36, 0.92, 0.002 * S);
    const charmMesh = makeMesh('spider_asymmetric_charm', charmRingGeo, matHardware);
    charmMesh.position.set(charmFrame.pos[0], charmFrame.pos[1], charmFrame.pos[2]);
    charmMesh.rotation.set(0.22, 0.35, -0.68);
    bodyPivot.add(charmMesh);
    charmRingGeo.dispose();

    // Pedicel waist bridge connecting cephalothorax to abdomen
    const pedicelGeo = makeLatheProfile([
        [0, -0.042 * S], [0.036 * S, -0.042 * S], [0.025 * S, 0], [0.036 * S, 0.042 * S], [0, 0.042 * S]
    ], 10);
    const pedicelMesh = makeMesh('spider_pedicel', pedicelGeo, matTrim);
    pedicelMesh.rotation.x = Math.PI * 0.5;
    pedicelMesh.position.set(0, L.abdPivotY, L.abdPivotZ);
    bodyPivot.add(pedicelMesh);
    pedicelGeo.dispose();

    // ---- 2. Articulated Abdomen (Opisthosoma) + Decal + Spinnerets + Optional Silk Orb ----
    const abdomenPivot = markNamedPart(mountPivotAtLocal('abdomen_pivot', bodyPivot, [0, L.abdPivotY, L.abdPivotZ], {
        role: 'abdomen_bob', kind: 'rigid_pivot', order: 'YXZ', axes: ['x', 'y'],
        limitsDeg: { x: [-16, 22], y: [-18, 18] }
    }));
    const abdOffset = makeOffsetGroup(abdomenPivot, 'abdomen_offset', { rot: [-0.14, 0, 0], pos: [0, 0.018 * S, -L.abdLen * 0.44] });

    const abdSpec = createCreatureTorsoSpec(L.abdLen, L.abdRx, L.abdRy, 0.96, 0.80, 0.018 * S, {
        dorsalRidge: 0.03, sternalKeel: 0.02, bellyFlat: 0.10
    });
    const abdGeo = abdSpec.makeTorsoGeo({ tubularSeg: 14, radialSeg: 16 });
    const abdMesh = markNamedPart(makeMesh('spider_abdomen', abdGeo, matChitin));
    abdOffset.add(abdMesh);
    abdGeo.dispose();

    const sAbdMid = abdSpec.evalAtZ(0);
    const abdBellyGeo = makeCurvedPatch(sAbdMid.rx * 1.25, L.abdLen * 0.66, 0.009 * S, 1 / (sAbdMid.rx * 1.05), 0, { segX: 6, segY: 4, oval: 0.9 });
    const abdBellyMesh = makeMesh('spider_abdomen_belly', abdBellyGeo, matBelly);
    abdBellyMesh.rotation.x = Math.PI * 0.5;
    abdBellyMesh.position.set(0, sAbdMid.botY + 0.003 * S, 0);
    abdOffset.add(abdBellyMesh);
    abdBellyGeo.dispose();

    mountSurfaceDecal('spider_abdomen_mark', abdMesh, matAbdomenDecal, [L.abdRx * 1.18, L.abdLen * 0.54], {
        face: '+y', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', offsetUV: [0, 0.012 * S], parent: abdOffset
    });

    // Asymmetric battle-notched chitin flank ridge on right side of abdomen
    const scarGeo = makeRoundedBox(0.016 * S, 0.024 * S, L.abdLen * 0.34, 0.006 * S, 2, 2.2);
    const scarFrame = abdSpec.evalSurfaceFrameAt(-0.02 * S, -1.18, -0.002 * S);
    const scarMesh = makeMesh('spider_flank_crest_r', scarGeo, matBand);
    scarMesh.position.set(scarFrame.pos[0], scarFrame.pos[1], scarFrame.pos[2]);
    scarMesh.rotation.set(0.08, -0.18, 0.55);
    abdOffset.add(scarMesh);
    scarGeo.dispose();

    // Rear Spinneret Cluster (3 nozzles at aft tip)
    const spinGeo = makeLatheProfile([
        [0, 0], [0.018 * S, 0], [0.014 * S, 0.028 * S], [0.006 * S, 0.044 * S], [0, 0.046 * S]
    ], 8);
    const spinOffsets = [
        [0, -0.014 * S, 0.14],
        [0.024 * S, 0.008 * S, -0.18],
        [-0.024 * S, 0.008 * S, -0.18]
    ];
    for (let i = 0; i < spinOffsets.length; i++) {
        const [sx, sy, tiltX] = spinOffsets[i];
        const sp = makeMesh(`spider_spinneret_${i + 1}`, spinGeo, matTrim);
        sp.position.set(sx, sy, -L.abdLen * 0.45);
        sp.rotation.set(-Math.PI * 0.5 + tiltX, sx > 0 ? 0.24 : sx < 0 ? -0.24 : 0, 0);
        abdOffset.add(sp);
    }
    spinGeo.dispose();

    if (hasChitinSpines) {
        const spineGeo = makeLatheProfile([
            [0, 0], [0.019 * S, 0], [0.011 * S, 0.032 * S], [0.004 * S, 0.056 * S], [0, 0.060 * S]
        ], 8);
        const spineZs = [L.abdLen * 0.22, -L.abdLen * 0.02, -L.abdLen * 0.24];
        for (let i = 0; i < spineZs.length; i++) {
            const zS = spineZs[i];
            const sSlice = abdSpec.evalAtZ(zS);
            for (const side of ['l', 'r']) {
                const sgn = side === 'l' ? 1 : -1;
                const spM = makeMesh(`spider_abd_spine_${i + 1}_${side}`, spineGeo, i === 1 ? matBand : matTrim);
                spM.position.set(sgn * sSlice.rx * 0.56, sSlice.topY - 0.026 * S, zS);
                spM.rotation.set(-0.34, 0, -sgn * (0.48 + (rand() - 0.5) * 0.06));
                abdOffset.add(spM);
            }
        }
        spineGeo.dispose();
    }

    if (hasSilkOrb) {
        const rOrb = 0.058 * S * Math.min(1.15, abdomenScale);
        const orbZ = -L.abdLen * 0.34;
        const sOrb = abdSpec.evalAtZ(orbZ);
        const orbY = sOrb.topY + rOrb * 0.36;

        const orbCoreGeo = makeSmoothBlob(rOrb, { wSeg: 10, hSeg: 8, amp: 0.03, scaleX: 1.04, scaleY: 0.94, scaleZ: 1.04 });
        const orbCore = makeMesh('spider_silk_orb_core', orbCoreGeo, matGlow, false);
        orbCore.position.set(0, orbY, orbZ);
        abdOffset.add(orbCore);
        orbCoreGeo.dispose();

        // Woven silk cradle straps anchoring the orb flush into the abdomen
        for (let s = 0; s < 2; s++) {
            const ang = s === 0 ? 0.58 : -0.58;
            const strapPts = [
                [-Math.cos(ang) * rOrb * 1.18, sOrb.topY - 0.022 * S, orbZ - Math.sin(ang) * rOrb * 0.85],
                [-Math.cos(ang) * rOrb * 0.82, orbY + rOrb * 0.62, orbZ - Math.sin(ang) * rOrb * 0.55],
                [0, orbY + rOrb * 0.96, orbZ],
                [Math.cos(ang) * rOrb * 0.82, orbY + rOrb * 0.62, orbZ + Math.sin(ang) * rOrb * 0.55],
                [Math.cos(ang) * rOrb * 1.18, sOrb.topY - 0.022 * S, orbZ + Math.sin(ang) * rOrb * 0.85]
            ];
            const strapGeo = makeTaperedTube(strapPts, 0.0085 * S, 12, 6, { profile: 'strap' });
            abdOffset.add(makeMesh(`spider_silk_strap_${s + 1}`, strapGeo, matSilk));
            strapGeo.dispose();
        }

        const claspGeo = makeRoundedBox(0.026 * S, 0.014 * S, 0.026 * S, 0.005 * S, 2, 2.2);
        const clasp = makeMesh('spider_silk_orb_clasp', claspGeo, matHardware);
        clasp.position.set(0, orbY + rOrb * 0.94, orbZ);
        abdOffset.add(clasp);
        claspGeo.dispose();
    }

    // ---- 3. Head, 8 Glossy Eyes, Articulated Chelicerae Fangs & Pedipalps ----
    const headPivot = markNamedPart(mountPivotAtLocal('head_pivot', bodyPivot, [0, L.headPivotY, L.headPivotZ], {
        role: 'head_look', kind: 'rigid_pivot', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-14, 14], y: [-18, 18], z: [-10, 10] }
    }));

    const headGeo = makeSmoothBlob(0.068 * S, { wSeg: 12, hSeg: 10, amp: 0.02, scaleX: 1.24, scaleY: 0.96, scaleZ: 0.86 });
    const headMesh = markNamedPart(makeMesh('spider_head_plate', headGeo, matChitin));
    headMesh.position.set(0, 0.006 * S, 0.010 * S);
    headPivot.add(headMesh);
    headGeo.dispose();

    const browGeo = makeRoundedBox(0.118 * S, 0.020 * S, 0.048 * S, 0.009 * S, 2, 2.3);
    const browMesh = makeMesh('spider_brow_visor', browGeo, matTrim);
    browMesh.position.set(0, 0.052 * S, 0.028 * S);
    browMesh.rotation.x = 0.24;
    headPivot.add(browMesh);
    browGeo.dispose();

    // 8 Glossy Arachnid Eyes (2 Hero AME + 2 ALE + 4 Posterior Crown Eyes)
    const rEyeMain = 0.027 * S;
    const rEyeMed = 0.016 * S;
    const rEyeSmall = 0.011 * S;
    const eyeMainGeo = new THREE.SphereGeometry(rEyeMain, 12, 10);
    eyeMainGeo.scale(1.0, 1.0, 0.72);
    const eyeMedGeo = new THREE.SphereGeometry(rEyeMed, 10, 8);
    eyeMedGeo.scale(1.0, 1.0, 0.76);
    const eyeSmallGeo = new THREE.SphereGeometry(rEyeSmall, 8, 6);
    const clBigGeo = new THREE.SphereGeometry(rEyeMain * 0.26, 8, 6);
    const clSmallGeo = new THREE.SphereGeometry(rEyeMain * 0.13, 6, 6);
    const clMedGeo = new THREE.SphereGeometry(rEyeMed * 0.25, 6, 6);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        // Anterior Median Eye (Hero)
        const ame = makeMesh(`spider_eye_ame_${side}`, eyeMainGeo, matEye, false);
        ame.userData.aoOccluder = false;
        ame.userData.aoReceiver = false;
        const cl1 = makeMesh(`spider_eye_cl1_${side}`, clBigGeo, matCatchlight, false);
        cl1.position.set(-rEyeMain * 0.24, rEyeMain * 0.28, rEyeMain * 0.62);
        const cl2 = makeMesh(`spider_eye_cl2_${side}`, clSmallGeo, matCatchlight, false);
        cl2.position.set(rEyeMain * 0.24, -rEyeMain * 0.22, rEyeMain * 0.62);
        ame.add(cl1, cl2);
        snapToSurface(ame, headMesh, { parent: headPivot, azimuthDeg: sgn * 19, elevationDeg: 10, normalOffset: -rEyeMain * 0.22 });

        // Anterior Lateral Eye
        const ale = makeMesh(`spider_eye_ale_${side}`, eyeMedGeo, matEye, false);
        ale.userData.aoOccluder = false;
        ale.userData.aoReceiver = false;
        const clM = makeMesh(`spider_eye_ale_cl_${side}`, clMedGeo, matCatchlight, false);
        clM.position.set(-rEyeMed * 0.22, rEyeMed * 0.26, rEyeMed * 0.66);
        ale.add(clM);
        snapToSurface(ale, headMesh, { parent: headPivot, azimuthDeg: sgn * 48, elevationDeg: 14, normalOffset: -rEyeMed * 0.24 });

        // Posterior Median & Lateral Crown Eyes
        const pme = makeMesh(`spider_eye_pme_${side}`, eyeSmallGeo, matEye, false);
        pme.userData.aoOccluder = false;
        snapToSurface(pme, headMesh, { parent: headPivot, azimuthDeg: sgn * 34, elevationDeg: 40, normalOffset: -rEyeSmall * 0.30 });

        const ple = makeMesh(`spider_eye_ple_${side}`, eyeSmallGeo, matEye, false);
        ple.userData.aoOccluder = false;
        snapToSurface(ple, headMesh, { parent: headPivot, azimuthDeg: sgn * 68, elevationDeg: 32, normalOffset: -rEyeSmall * 0.30 });
    }
    eyeMainGeo.dispose(); eyeMedGeo.dispose(); eyeSmallGeo.dispose();
    clBigGeo.dispose(); clSmallGeo.dispose(); clMedGeo.dispose();

    // Articulated Chelicerae & Curved Fangs (jaw_pivot)
    const jawPivot = markNamedPart(mountPivotAtLocal('jaw_pivot', headPivot, [0, -0.022 * S, 0.044 * S], {
        role: 'jaw_bite', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [0, 34] }
    }));
    const chelGeo = makeSmoothBlob(0.022 * S, { wSeg: 8, hSeg: 6, amp: 0.02, scaleX: 0.88, scaleY: 1.32, scaleZ: 0.92 });
    const venomGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const chel = makeMesh(`spider_chelicera_${side}`, chelGeo, matTrim);
        chel.position.set(sgn * 0.022 * S, -0.012 * S, 0.008 * S);
        chel.rotation.set(0.18, sgn * 0.12, -sgn * 0.08);
        jawPivot.add(chel);

        const fangGeo = makeTaperedTube([
            [sgn * 0.024 * S, -0.032 * S, 0.014 * S],
            [sgn * 0.020 * S, -0.056 * S, 0.020 * S],
            [sgn * 0.008 * S, -0.068 * S, 0.014 * S]
        ], [0.0095 * S, 0.0065 * S, 0.0022 * S], 8, 8);
        jawPivot.add(makeMesh(`spider_fang_${side}`, fangGeo, matFang));
        fangGeo.dispose();

        const vBead = makeMesh(`spider_venom_tip_${side}`, venomGeo, matGlow, false);
        vBead.position.set(sgn * 0.008 * S, -0.068 * S, 0.014 * S);
        jawPivot.add(vBead);
    }
    chelGeo.dispose();
    venomGeo.dispose();

    // Articulated Sensory Pedipalps (with subtle asymmetric hero pose inside offset groups)
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const palpPivot = mountPivotAtLocal(`palp_${side}_pivot`, headPivot, [sgn * 0.056 * S, -0.018 * S, 0.036 * S], {
            role: 'pedipalp_feel', kind: 'rigid_pivot', order: 'YXZ', axes: ['x', 'y'],
            limitsDeg: { x: [-28, 28], y: [-24, 24] }
        });
        const palpOff = makeOffsetGroup(palpPivot, `palp_${side}_offset`, {
            rot: [side === 'l' ? -0.14 : 0.06, sgn * 0.16, 0],
            pos: [0, 0, 0]
        });
        const palpGeo = makeTaperedTube([
            [0, 0, -0.008 * S],
            [sgn * 0.028 * S, -0.006 * S, 0.036 * S],
            [sgn * 0.020 * S, -0.036 * S, 0.068 * S],
            [sgn * 0.010 * S, -0.048 * S, 0.082 * S]
        ], [0.014 * S, 0.016 * S, 0.018 * S, 0.012 * S], 10, 8);
        palpOff.add(makeMesh(`spider_pedipalp_${side}`, palpGeo, matBand));
        palpGeo.dispose();
    }

    // ---- 4. Eight Articulated Arachnid Legs (buildMechanicalLeg: leg_l1..4, leg_r1..4) ----
    const coxaGeo = makeSmoothBlob(0.022 * S, { wSeg: 8, hSeg: 6, amp: 0.01, scaleX: 1.15, scaleY: 0.95, scaleZ: 1.0 });
    const patellaGeo = makeSmoothBlob(0.021 * S, { wSeg: 8, hSeg: 6, amp: 0.01, scaleX: 1.08, scaleY: 1.12, scaleZ: 1.08 });
    const tarsusGeo = makeSmoothBlob(0.013 * S, { wSeg: 8, hSeg: 6, amp: 0.01, scaleX: 1.0, scaleY: 0.85, scaleZ: 1.35 });
    const legSpurGeo = makeLatheProfile([
        [0, 0], [0.0085 * S, 0], [0.005 * S, 0.018 * S], [0, 0.028 * S]
    ], 6);

    const pairDefs = [
        { idx: 1, zFrac: 0.62, yawDeg: 44, reachMul: 1.10, liftMul: 1.08 },
        { idx: 2, zFrac: 0.20, yawDeg: 14, reachMul: 0.98, liftMul: 1.00 },
        { idx: 3, zFrac: -0.22, yawDeg: -16, reachMul: 0.98, liftMul: 0.98 },
        { idx: 4, zFrac: -0.62, yawDeg: -46, reachMul: 1.14, liftMul: 1.12 }
    ];

    const legLengths = [];
    let frontLegLen = 0.25 * S;
    let rearLegLen = 0.25 * S;
    const frontCoxaZ = L.cephHalfL * pairDefs[0].zFrac;
    const rearCoxaZ = L.cephHalfL * pairDefs[3].zFrac;

    for (const pair of pairDefs) {
        const zCoxa = L.cephHalfL * pair.zFrac;
        const sLeg = cephSpec.evalAtZ(zCoxa);
        const yCoxa = sLeg.cy - sLeg.ry * 0.16;
        const angRad = (pair.yawDeg * Math.PI) / 180;
        const kneeReach = L.legReach * 0.56 * pair.reachMul;
        const footReach = L.legReach * 1.00 * pair.reachMul;

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const xCoxa = sgn * (sLeg.rx * 0.78);
            const dirX = sgn * Math.cos(angRad);
            const dirZ = Math.sin(angRad);

            const leg = buildMechanicalLeg(`leg_${side}${pair.idx}`, bodyPivot, {
                coxaPos: [xCoxa, yCoxa, zCoxa],
                kneePos: [xCoxa + dirX * kneeReach, yCoxa + L.kneeLift * pair.liftMul, zCoxa + dirZ * kneeReach],
                footPos: [xCoxa + dirX * footReach, -L.hipY + L.footPadH, zCoxa + dirZ * footReach],
                includeFemurPivot: true,
                includeAnklePivot: false,
                coxaLimitsDeg: { y: [-24, 24] },
                femurLimitsDeg: { x: [-35, 35], z: [-35, 35] },
                kneeLimitsDeg: { x: [-55, 40], z: [-55, 40] }
            });

            legLengths.push(leg.legLength);
            if (pair.idx === 1) frontLegLen = leg.legLength;
            if (pair.idx === 4) rearLegLen = leg.legLength;

            // Coxa trochanter socket embedded into cephalothorax
            const coxaM = makeMesh(`spider_coxa_${side}${pair.idx}`, coxaGeo, matTrim);
            leg.femurHost.add(coxaM);

            // Sculpted arched femur segment + colorful stripe band
            const fEnd = leg.femurEndLocal;
            const fMid = [fEnd[0] * 0.5, fEnd[1] * 0.5 + 0.016 * S, fEnd[2] * 0.5];
            const femurGeo = makeTaperedTube([[0, 0, 0], fMid, fEnd], [0.020 * S, 0.023 * S, 0.016 * S], 8, 8);
            leg.femurHost.add(makeMesh(`spider_femur_${side}${pair.idx}`, femurGeo, matChitin));
            femurGeo.dispose();

            const fBandA = [fEnd[0] * 0.42, fEnd[1] * 0.42 + 0.014 * S, fEnd[2] * 0.42];
            const fBandB = [fEnd[0] * 0.62, fEnd[1] * 0.62 + 0.014 * S, fEnd[2] * 0.62];
            const fBandGeo = makeTaperedTube([fBandA, fBandB], [0.0245 * S, 0.023 * S], 6, 8);
            leg.femurHost.add(makeMesh(`spider_femur_band_${side}${pair.idx}`, fBandGeo, matBand));
            fBandGeo.dispose();

            // Patella knee cap + optional dorsal spur
            const patM = makeMesh(`spider_patella_${side}${pair.idx}`, patellaGeo, matTrim);
            leg.kneePivot.add(patM);

            if (hasChitinSpines) {
                const spur = makeMesh(`spider_knee_spur_${side}${pair.idx}`, legSpurGeo, matHardware);
                spur.position.set(0, 0.012 * S, 0);
                spur.rotation.set(-0.25, 0, -sgn * 0.22);
                leg.kneePivot.add(spur);
            }

            // Sculpted tibia-metatarsus segment + stripe band + tarsus foot
            const tEnd = leg.footEndLocal;
            const tMid = [tEnd[0] * 0.48, tEnd[1] * 0.48 + 0.014 * S, tEnd[2] * 0.48];
            const tibiaGeo = makeTaperedTube([[0, 0, 0], tMid, tEnd], [0.016 * S, 0.013 * S, 0.0075 * S], 8, 8);
            leg.kneePivot.add(makeMesh(`spider_tibia_${side}${pair.idx}`, tibiaGeo, matChitin));
            tibiaGeo.dispose();

            const tBandA = [tEnd[0] * 0.36, tEnd[1] * 0.36 + 0.012 * S, tEnd[2] * 0.36];
            const tBandB = [tEnd[0] * 0.56, tEnd[1] * 0.56 + 0.012 * S, tEnd[2] * 0.56];
            const tBandGeo = makeTaperedTube([tBandA, tBandB], [0.0155 * S, 0.0135 * S], 6, 8);
            leg.kneePivot.add(makeMesh(`spider_tibia_band_${side}${pair.idx}`, tBandGeo, matBand));
            tBandGeo.dispose();

            const footM = makeMesh(`spider_tarsus_${side}${pair.idx}`, tarsusGeo, matFang);
            footM.position.set(tEnd[0], tEnd[1], tEnd[2]);
            leg.kneePivot.add(footM);
        }
    }
    coxaGeo.dispose();
    patellaGeo.dispose();
    tarsusGeo.dispose();
    legSpurGeo.dispose();

    // ---- 5. Standard Sockets & Analytical Colliders ----
    addSocket('head_top', headPivot, [0, 0.072 * S, 0.012 * S], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', jawPivot, [0, -0.055 * S, 0.025 * S], [0, 0, 0], { accepts: ['vfx_breath'] });
    addSocket('rider_seat', bodyPivot, [0, L.cephRy + 0.018 * S, -0.01 * S], [0, 0, 0], { accepts: ['character_rider'] });

    addAutoCollider([cephMesh, abdMesh], { name: 'col_spider_body', type: 'capsule', parentNode: bodyPivot, layer: 'creature', axis: 'z' });
    addAutoCollider(animGroup, { name: 'col_spider_stance', type: 'box', parentNode: animGroup, layer: 'creature' });

    const avgLegLen = legLengths.reduce((acc, v) => acc + v, 0) / Math.max(1, legLengths.length);

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {
            legLength: Number(avgLegLen.toFixed(4)),
            frontLegLength: Number(frontLegLen.toFixed(4)),
            rearLegLength: Number(rearLegLen.toFixed(4)),
            hipHeight: Number(L.hipY.toFixed(4)),
            axleSpan: Number((frontCoxaZ - rearCoxaZ).toFixed(4)),
            stridePhaseCount: 4
        }
    });
}