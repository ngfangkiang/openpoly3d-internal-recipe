// Asset: giant_wasp | Pack: insects_micro | OpenPoly3D V1.0 Recipe
// Blueprint: Flying arthropod (aquatic_flyer) | Vinyl-chibi banded gaster, 4 veined airfoil wings, 6 articulated legs, venomous stinger
export const meta = {
    id: 'giant_wasp',
    name: 'Giant Wasp',
    pack: 'insects_micro',
    archetype: 'creature_mount',
    rigClass: 'aquatic_flyer',
    pivot: 'center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'air', clearanceRadius: 1.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['flying_creature', 'stinger_attack', 'wing_flap'],
    sceneTags: ['insect', 'wasp', 'hornet', 'flyer', 'arthropod', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'yellowjacket', options: ['yellowjacket', 'crimson_hornet', 'emerald_jewel'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 1.25, min: 1.05, max: 1.50, step: 0.05 },
        wingSpan: { type: 'number', group: 'proportion', default: 1.55, min: 1.20, max: 1.95, step: 0.05 },
        hasArmorCrest: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Royal Yellowjacket', values: { colorway: 'yellowjacket', accentColor: '', bodyLength: 1.25, wingSpan: 1.55, hasArmorCrest: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Scout Wasp', values: { colorway: 'yellowjacket', accentColor: '', bodyLength: 1.05, wingSpan: 1.20, hasArmorCrest: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Titan Crimson Hornet', values: { colorway: 'crimson_hornet', accentColor: '', bodyLength: 1.50, wingSpan: 1.95, hasArmorCrest: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Venom Glow Swarm', values: { colorway: 'emerald_jewel', accentColor: '#00E5FF', bodyLength: 1.30, wingSpan: 1.60, hasArmorCrest: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Striker Hornet', values: { colorway: 'crimson_hornet', accentColor: '#FF9E2C', bodyLength: 1.35, wingSpan: 1.75, hasArmorCrest: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['giant_stag_beetle', 'hornet_hive_nest', 'giant_praying_mantis', 'amber_honeycomb_crystal'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset, mountPivotAtLocal,
        makeRoundedBox, makeLatheProfile, makeLoftSurface, makeTaperedTube, makeCurvedPatch,
        makeSmoothBlob, makeFaceted, makeCanvasDecal, mountSurfaceDecal,
        createCreatureTorsoSpec, makeCreatureHeadLoft, buildCreatureFacialFeatures,
        buildMechanicalLeg, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['yellowjacket', 'crimson_hornet', 'emerald_jewel'], 'yellowjacket');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 1.05, 1.50, 1.25);
    const wingSpan = clamp(options.wingSpan, 1.20, 1.95, 1.55);
    const hasArmorCrest = options.hasArmorCrest !== undefined ? Boolean(options.hasArmorCrest) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, wingSpan, hasArmorCrest, nightMode, scale: S });

    const PALETTES = {
        yellowjacket: { primary: '#E8A924', dark: '#23262E', belly: '#7A542A', metal: '#D4A24C', wing: '#E8D9AE', glow: '#9CFF2E' },
        crimson_hornet: { primary: '#C93B4B', dark: '#1E1B24', belly: '#5C2C2A', metal: '#D4A24C', wing: '#F2C4A8', glow: '#FF9E2C' },
        emerald_jewel: { primary: '#2D9E73', dark: '#162429', belly: '#264A43', metal: '#B8C4D0', wing: '#B0F2E4', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.yellowjacket;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        bodyLen: bodyLength * S,
        thoraxLen: bodyLength * 0.42 * S,
        thoraxRx: 0.175 * S,
        thoraxRy: 0.185 * S,
        thoraxCenterZ: 0.18 * S,
        headLen: 0.30 * S,
        headW: 0.25 * S,
        headH: 0.24 * S,
        headY: 0.03 * S,
        headZ: 0.18 * S + bodyLength * 0.21 * S - 0.02 * S,
        abdomenPivotY: -0.02 * S,
        abdomenPivotZ: 0.18 * S - bodyLength * 0.21 * S - 0.06 * S,
        abdomenLen: bodyLength * 0.56 * S,
        rAbdomenMax: 0.185 * S,
        stingerLen: 0.22 * S,
        wingSpan: wingSpan * S,
        wingHalfSpan: wingSpan * 0.5 * S,
        wingRootY: 0.135 * S,
        wingRootZ: 0.20 * S,
        legLen: 0.42 * S,
        hipH: 0.36 * S,
        hasArmorCrest
    });

    const matPrimary = makeMat('mat_wasp_primary', 'primary_surface', {
        color: pal.primary, roughness: 0.34, metalness: 0.08, clearcoat: 0.35, clearcoatRoughness: 0.22, microKind: 'scales'
    });
    const matDark = makeMat('mat_wasp_dark', 'secondary_trim', {
        color: pal.dark, roughness: 0.42, metalness: 0.10, microKind: 'hide_wrinkle'
    });
    const matBelly = makeMat('mat_wasp_belly', 'organic_skin', {
        color: pal.belly, roughness: 0.78, metalness: 0.02
    });
    const matMetal = makeMat('mat_wasp_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matWing = makeMat('mat_wasp_wing', 'glass_clear', {
        color: pal.wing, roughness: 0.12, metalness: 0.12, transparent: true, opacity: 0.54, depthWrite: false
    });
    const matGlow = makeMat('mat_wasp_glow', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38, nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const decalMat = makeCanvasDecal('mat_wasp_thorax_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.dark;
        ctx.beginPath();
        ctx.moveTo(w * 0.50, h * 0.08);
        ctx.lineTo(w * 0.86, h * 0.44);
        ctx.lineTo(w * 0.72, h * 0.54);
        ctx.lineTo(w * 0.50, h * 0.30);
        ctx.lineTo(w * 0.28, h * 0.54);
        ctx.lineTo(w * 0.14, h * 0.44);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = pal.primary;
        ctx.beginPath();
        ctx.moveTo(w * 0.50, h * 0.44);
        ctx.lineTo(w * 0.76, h * 0.74);
        ctx.lineTo(w * 0.64, h * 0.84);
        ctx.lineTo(w * 0.50, h * 0.66);
        ctx.lineTo(w * 0.36, h * 0.84);
        ctx.lineTo(w * 0.24, h * 0.74);
        ctx.closePath();
        ctx.fill();
    }, { size: 256, roughness: 0.38, metalness: 0.06, alphaTest: 0.25 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.yellowjacket;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_wasp_primary) matByName.mat_wasp_primary.color.set(p.primary);
        if (matByName.mat_wasp_dark) matByName.mat_wasp_dark.color.set(p.dark);
        if (matByName.mat_wasp_belly) matByName.mat_wasp_belly.color.set(p.belly);
        if (matByName.mat_wasp_metal) matByName.mat_wasp_metal.color.set(p.metal);
        if (matByName.mat_wasp_wing) matByName.mat_wasp_wing.color.set(p.wing);
        if (matByName.mat_wasp_glow) {
            matByName.mat_wasp_glow.color.set(g);
            setDayEmissive(matByName.mat_wasp_glow, g, 0.38);
            setNightEmissive(matByName.mat_wasp_glow, g, 1.65);
        }
    });

    // ---- 1. Root & Hover Attitude Offset ----
    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, 0, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-25, 25], y: [-35, 35], z: [-25, 25] }
    }));
    const bodyOffset = makeBoneOffset(bodyPivot, 'body_offset', [-0.10, 0, 0], [0, 0, 0], { isPreview: false });

    // ---- 2. Sculpted Thorax (Mesosoma) ----
    const thoraxSpec = createCreatureTorsoSpec(L.thoraxLen, L.thoraxRx, L.thoraxRy, 0.84, 0.72, 0.03 * S, {
        dorsalRidge: 0.14, sternalKeel: 0.12
    });
    const thoraxMesh = markNamedPart(makeMesh('wasp_thorax', thoraxSpec.makeTorsoGeo({ tubularSeg: 16, radialSeg: 14 }), matDark));
    thoraxMesh.position.set(0, 0, L.thoraxCenterZ);
    bodyOffset.add(thoraxMesh);

    const sThoraxMid = thoraxSpec.evalAtZ(0);
    const scutumGeo = makeCurvedPatch(sThoraxMid.rx * 1.55, L.thoraxLen * 0.62, 0.016 * S, 1 / (sThoraxMid.rx * 1.15), 0.28, { oval: 0.88 });
    const scutumMesh = makeMesh('wasp_scutum_plate', scutumGeo, matPrimary);
    scutumMesh.rotation.x = -Math.PI * 0.5;
    scutumMesh.position.set(0, sThoraxMid.topY + 0.004 * S, L.thoraxCenterZ + 0.02 * S);
    bodyOffset.add(scutumMesh);
    scutumGeo.dispose();

    mountSurfaceDecal('wasp_thorax_emblem', scutumMesh, decalMat, [sThoraxMid.rx * 1.05, L.thoraxLen * 0.42], {
        face: '+y', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: bodyOffset
    });

    const sternumGeo = makeCurvedPatch(sThoraxMid.rx * 1.18, L.thoraxLen * 0.56, 0.012 * S, 1 / (sThoraxMid.rx * 1.1), 0, { oval: 0.82 });
    const sternumMesh = makeMesh('wasp_sternum_plate', sternumGeo, matBelly);
    sternumMesh.rotation.x = Math.PI * 0.5;
    sternumMesh.position.set(0, sThoraxMid.botY + 0.002 * S, L.thoraxCenterZ);
    bodyOffset.add(sternumMesh);
    sternumGeo.dispose();

    const pronotumGeo = makeRoundedBox(L.thoraxRx * 1.82, 0.085 * S, 0.11 * S, 0.032 * S, { segments: 3, smoothness: 2.35, taper: 0.86 });
    const pronotumMesh = makeMesh('wasp_pronotum_collar', pronotumGeo, matPrimary);
    pronotumMesh.position.set(0, L.thoraxRy * 0.52, L.thoraxCenterZ + L.thoraxLen * 0.34);
    pronotumMesh.rotation.x = 0.24;
    bodyOffset.add(pronotumMesh);
    pronotumGeo.dispose();

    // ---- Hero Asymmetry: Right-Flank Amber Venom/Pollen Sac & Clasp ----
    const pollenSacGeo = makeSmoothBlob(0.052 * S, { wSeg: 10, hSeg: 8, amp: 0.08, freq: 2.2, scaleX: 0.85, scaleY: 1.15, scaleZ: 1.25, seed: 19 });
    const pollenSac = makeMesh('wasp_amber_sac_r', pollenSacGeo, matGlow, false);
    pollenSac.position.set(-L.thoraxRx * 0.92, -0.02 * S, L.thoraxCenterZ - 0.07 * S);
    pollenSac.rotation.z = -0.22;
    bodyOffset.add(pollenSac);
    pollenSacGeo.dispose();

    const sacBandGeo = makeRoundedBox(0.038 * S, 0.082 * S, 0.026 * S, 0.008 * S, { segments: 2, smoothness: 2.2 });
    const sacBand = makeMesh('wasp_amber_sac_clasp_r', sacBandGeo, matMetal);
    sacBand.position.set(-L.thoraxRx * 0.88, -0.015 * S, L.thoraxCenterZ - 0.07 * S);
    bodyOffset.add(sacBand);
    sacBandGeo.dispose();

    // ---- Structure Toggle: Dorsal Pronotum Armor Crest & Shoulder Pauldrons ----
    if (L.hasArmorCrest) {
        const crestPts = [
            [0, sThoraxMid.topY - 0.01 * S, L.thoraxCenterZ + L.thoraxLen * 0.34],
            [0, sThoraxMid.topY + 0.085 * S, L.thoraxCenterZ + L.thoraxLen * 0.14],
            [0, sThoraxMid.topY + 0.095 * S, L.thoraxCenterZ - L.thoraxLen * 0.12],
            [0, sThoraxMid.topY + 0.025 * S, L.thoraxCenterZ - L.thoraxLen * 0.36]
        ];
        const crestGeo = makeTaperedTube(crestPts, [0.022 * S, 0.044 * S, 0.038 * S, 0.014 * S], 10, 6, {
            profile: 'd_trim', aspect: 1.45, normalHint: [0, 1, 0]
        });
        bodyOffset.add(markNamedPart(makeMesh('wasp_dorsal_crest', crestGeo, matDark)));
        crestGeo.dispose();

        for (let i = 0; i < 3; i++) {
            const studGeo = makeRoundedBox(0.026 * S, 0.024 * S, 0.042 * S, 0.008 * S, { segments: 2, smoothness: 2.3 });
            const stud = makeMesh(`wasp_crest_stud_${i}`, studGeo, matMetal);
            stud.position.set(0, sThoraxMid.topY + (0.068 - i * 0.008) * S, L.thoraxCenterZ + (0.12 - i * 0.11) * S);
            bodyOffset.add(stud);
            studGeo.dispose();
        }

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const pauldronGeo = makeCurvedPatch(0.11 * S, 0.15 * S, 0.018 * S, 4.2, 1.8, { oval: 0.78 });
            const pauldron = makeMesh(`wasp_wing_guard_${side}`, pauldronGeo, matPrimary);
            pauldron.position.set(sgn * (L.thoraxRx * 0.86), L.wingRootY + 0.026 * S, L.wingRootZ + 0.02 * S);
            pauldron.rotation.set(0.18, sgn * 0.32, sgn * -0.58);
            bodyOffset.add(pauldron);
            pauldronGeo.dispose();
        }
    }

    // ---- 3. Head, Compound Eyes, Ocelli, Mandibles & Antennae ----
    const headPivot = markNamedPart(makeBonePivot('head_pivot', bodyOffset, [0, L.headY, L.headZ], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-25, 30], y: [-35, 35], z: [-20, 20] }
    }));

    const neckGeo = makeTaperedTube([[0, -0.01 * S, -0.06 * S], [0, 0, 0.02 * S]], [0.068 * S, 0.058 * S], 6, 8);
    headPivot.add(makeMesh('wasp_neck_bridge', neckGeo, matDark));
    neckGeo.dispose();

    const headSpec = {
        headProfile: 'arthropod_insect', headLen: L.headLen,
        craniumW: L.headW, craniumH: L.headH, snoutW: L.headW * 0.56, snoutH: L.headH * 0.50, snoutDrop: 0.045 * S
    };
    const headMesh = markNamedPart(makeMesh('wasp_head', makeCreatureHeadLoft(headSpec), matDark));
    headPivot.add(headMesh);

    const face = buildCreatureFacialFeatures(headSpec, headMesh, headPivot, {
        skin: matDark, primary: matPrimary, trim: matPrimary, horn: matMetal
    }, { archetypeRole: 'arthropod_insect', irisColor: glowHex, pupilShape: 'round' });

    const clypeusGeo = makeRoundedBox(L.headW * 0.46, L.headH * 0.44, 0.048 * S, 0.018 * S, { segments: 2, smoothness: 2.35, taper: 0.72 });
    const clypeus = makeMesh('wasp_face_mask', clypeusGeo, matPrimary);
    clypeus.position.set(0, -0.025 * S, L.headLen * 0.68);
    clypeus.rotation.x = 0.22;
    headPivot.add(clypeus);
    clypeusGeo.dispose();

    // Three glossy crown ocelli
    const ocelliOffsets = [[0, L.headH * 0.48, L.headLen * 0.28], [0.032 * S, L.headH * 0.46, L.headLen * 0.22], [-0.032 * S, L.headH * 0.46, L.headLen * 0.22]];
    for (const [idx, oPos] of ocelliOffsets.entries()) {
        const ocGeo = makeFaceted(new THREE.OctahedronGeometry(0.014 * S, 1));
        const oc = makeMesh(`wasp_ocellus_${idx}`, ocGeo, matGlow, false);
        oc.position.set(oPos[0], oPos[1], oPos[2]);
        headPivot.add(oc);
        ocGeo.dispose();
    }

    // Articulated segmented antennae (with slight organic micro-asymmetry)
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const antPivot = markNamedPart(makeBonePivot(`antenna_${side}_pivot`, headPivot, [sgn * 0.048 * S, 0.065 * S, L.headLen * 0.56], {
            role: 'antenna_sway', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y', 'z'],
            limitsDeg: { x: [-25, 25], y: [-30, 30], z: [-20, 20] }
        }));
        const asymLift = (side === 'r' ? 0.022 : 0) * S + (rand() - 0.5) * 0.012 * S;
        const antPts = [
            [0, 0, -0.015 * S],
            [sgn * 0.055 * S, 0.075 * S, 0.095 * S],
            [sgn * 0.135 * S, 0.095 * S + asymLift, 0.20 * S],
            [sgn * 0.185 * S, 0.045 * S + asymLift, 0.28 * S]
        ];
        const antGeo = makeTaperedTube(antPts, [0.014 * S, 0.012 * S, 0.010 * S, 0.005 * S], 10, 6);
        antPivot.add(makeMesh(`wasp_antenna_${side}`, antGeo, matDark));
        antGeo.dispose();

        const scapeRingGeo = makeRoundedBox(0.024 * S, 0.024 * S, 0.024 * S, 0.008 * S, { segments: 2, smoothness: 2.2 });
        const scapeRing = makeMesh(`wasp_antenna_socket_${side}`, scapeRingGeo, matPrimary);
        scapeRing.position.set(0, 0.004 * S, 0.004 * S);
        antPivot.add(scapeRing);
        scapeRingGeo.dispose();
    }

    // Serrated chitin pincer tips on jaw
    const jawHost = face?.jawHost || face?.jawPivot || headPivot;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const mandPts = [
            [sgn * 0.045 * S, -0.045 * S, 0.04 * S],
            [sgn * 0.052 * S, -0.078 * S, 0.125 * S],
            [sgn * 0.012 * S, -0.092 * S, 0.175 * S]
        ];
        const mandGeo = makeTaperedTube(mandPts, [0.022 * S, 0.018 * S, 0.005 * S], 8, 6, { profile: 'd_trim', normalHint: [0, 1, 0] });
        jawHost.add(makeMesh(`wasp_mandible_tip_${side}`, mandGeo, matMetal));
        mandGeo.dispose();
    }

    // ---- 4. Pinched Petiole Waist & Articulated Banded Abdomen (Gaster) + Stinger ----
    const petiolePts = [
        [0, -0.01 * S, L.thoraxCenterZ - L.thoraxLen * 0.42],
        [0, L.abdomenPivotY + 0.01 * S, L.abdomenPivotZ + 0.03 * S],
        [0, L.abdomenPivotY, L.abdomenPivotZ - 0.05 * S]
    ];
    const petioleGeo = makeTaperedTube(petiolePts, [0.068 * S, 0.032 * S, 0.062 * S], 8, 8);
    bodyOffset.add(markNamedPart(makeMesh('wasp_petiole_waist', petioleGeo, matDark)));
    petioleGeo.dispose();

    const tailPivot = markNamedPart(makeBonePivot('tail_pivot', bodyOffset, [0, L.abdomenPivotY, L.abdomenPivotZ], {
        role: 'abdomen_root', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'],
        limitsDeg: { x: [-25, 35], y: [-20, 20] }
    }));
    const tailOffset = makeBoneOffset(tailPivot, 'abdomen_curve_offset', [0.16, 0, 0], [0, 0, 0], { isPreview: false });

    const segLen = L.abdomenLen / 3;
    const tail1Bone = markNamedPart(makeBonePivot('tail_1_bone', tailOffset, [0, 0, 0], {
        role: 'tail_swim', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-20, 25], y: [-15, 15] }
    }));
    const tail2Bone = markNamedPart(makeBonePivot('tail_2_bone', tail1Bone, [0, -0.02 * S, -segLen * 0.92], {
        role: 'tail_swim', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-25, 30], y: [-15, 15] }
    }));
    const tail3Bone = markNamedPart(makeBonePivot('tail_3_bone', tail2Bone, [0, -0.025 * S, -segLen * 0.90], {
        role: 'tail_swim', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-25, 35], y: [-15, 15] }
    }));

    // Sculpted overlapping banded tergite shells (bold alternating yellow/black stripes, watertight lathe profiles)
    const tergiteSpecs = [
        { host: tail1Bone, name: 'abdomen_band_1', zPos: -segLen * 0.22, rFront: 0.055, rMid: 0.145, rRear: 0.168, len: segLen * 0.62, mat: matDark },
        { host: tail1Bone, name: 'abdomen_band_2', zPos: -segLen * 0.72, rFront: 0.158, rMid: 0.185, rRear: 0.182, len: segLen * 0.58, mat: matPrimary },
        { host: tail2Bone, name: 'abdomen_band_3', zPos: -segLen * 0.22, rFront: 0.174, rMid: 0.180, rRear: 0.166, len: segLen * 0.58, mat: matDark },
        { host: tail2Bone, name: 'abdomen_band_4', zPos: -segLen * 0.70, rFront: 0.158, rMid: 0.158, rRear: 0.136, len: segLen * 0.56, mat: matPrimary },
        { host: tail3Bone, name: 'abdomen_band_5', zPos: -segLen * 0.20, rFront: 0.128, rMid: 0.122, rRear: 0.094, len: segLen * 0.54, mat: matDark },
        { host: tail3Bone, name: 'abdomen_band_6', zPos: -segLen * 0.62, rFront: 0.088, rMid: 0.074, rRear: 0.036, len: segLen * 0.50, mat: matPrimary }
    ];
    for (const seg of tergiteSpecs) {
        const halfSeg = seg.len * 0.5;
        const prof = [
            [0, -halfSeg],
            [seg.rRear * S * 0.85, -halfSeg],
            [seg.rRear * S, -halfSeg * 0.65],
            [seg.rMid * S, 0],
            [seg.rFront * S, halfSeg * 0.65],
            [seg.rFront * S * 0.85, halfSeg],
            [0, halfSeg]
        ];
        const segGeo = makeLatheProfile(prof, 14, [0.94, 1.0, 1.06]);
        const segMesh = makeMesh(`wasp_${seg.name}`, segGeo, seg.mat);
        segMesh.rotation.x = Math.PI * 0.5;
        segMesh.position.set(0, 0, seg.zPos);
        seg.host.add(segMesh);
        segGeo.dispose();
    }

    // Venomous stinger needle + glowing venom collar
    const stingerProf = [
        [0, 0],
        [0.036 * S, 0.015 * S],
        [0.026 * S, L.stingerLen * 0.35],
        [0.012 * S, L.stingerLen * 0.78],
        [0, L.stingerLen]
    ];
    const stingerGeo = makeLatheProfile(stingerProf, 10);
    const stingerMesh = markNamedPart(makeMesh('wasp_stinger', stingerGeo, matDark));
    stingerMesh.rotation.x = -Math.PI * 0.5 + 0.16;
    stingerMesh.position.set(0, -0.01 * S, -segLen * 0.80);
    tail3Bone.add(stingerMesh);
    stingerGeo.dispose();

    const venomRingProf = [
        [0, 0], [0.024 * S, 0.008 * S], [0.028 * S, 0.032 * S], [0.016 * S, 0.052 * S], [0, 0.056 * S]
    ];
    const venomGeo = makeLatheProfile(venomRingProf, 10);
    const venomMesh = makeMesh('wasp_stinger_venom', venomGeo, matGlow, false);
    venomMesh.rotation.x = -Math.PI * 0.5 + 0.16;
    venomMesh.position.set(0, -0.014 * S, -segLen * 0.80 - L.stingerLen * 0.52);
    tail3Bone.add(venomMesh);
    venomGeo.dispose();

    if (L.hasArmorCrest) {
        const sheathGeo = makeRoundedBox(0.068 * S, 0.052 * S, 0.085 * S, 0.018 * S, { segments: 2, smoothness: 2.3, taper: 0.65 });
        const sheathMesh = makeMesh('wasp_stinger_guard', sheathGeo, matMetal);
        sheathMesh.position.set(0, 0.024 * S, -segLen * 0.76);
        sheathMesh.rotation.x = 0.24;
        tail3Bone.add(sheathMesh);
        sheathGeo.dispose();
    }

    // ---- 5. Double-Pair Translucent Veined Airfoil Wings (Left = +X, Right = -X) ----
    const wingElbows = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const wingPivot = markNamedPart(makeBonePivot(`wing_${side}_pivot`, bodyOffset, [sgn * L.thoraxRx * 0.72, L.wingRootY, L.wingRootZ], {
            role: 'wing_flap', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y', 'z'],
            limitsDeg: { x: [-25, 25], y: [-35, 35], z: sgn > 0 ? [-55, 65] : [-65, 55] }
        }));
        const wingOffset = makeBoneOffset(wingPivot, `wing_${side}_offset`, [0.10, sgn * -0.26, sgn * 0.24], [0, 0, 0], { isPreview: false });

        // Wing hinge tegula (embedded into thorax shoulder)
        const tegulaGeo = makeSmoothBlob(0.044 * S, { wSeg: 8, hSeg: 6, amp: 0.05, scaleX: 1.1, scaleY: 0.78, scaleZ: 1.3, seed: 7 });
        const tegula = makeMesh(`wasp_tegula_${side}`, tegulaGeo, matPrimary);
        tegula.position.set(-sgn * 0.015 * S, 0.006 * S, 0.01 * S);
        wingOffset.add(tegula);
        tegulaGeo.dispose();

        const elbowPos = [sgn * L.wingHalfSpan * 0.44, 0.02 * S, -0.06 * S];
        const wingElbow = markNamedPart(makeBonePivot(`wing_elbow_${side}_pivot`, wingOffset, elbowPos, {
            role: 'wing_flex', kind: 'skinned_bone', order: 'XYZ', axes: ['y', 'z'],
            limitsDeg: { y: [-20, 20], z: sgn > 0 ? [-35, 25] : [-25, 35] }
        }));
        wingElbows[side] = wingElbow;

        // Forewing airfoil loft (horizontal flat wing: normalHint=[0,1,0], binormalHint=[0,0,1])
        const fwLen = L.wingHalfSpan;
        const fwPath = [
            [-sgn * 0.02 * S, 0, 0],
            [sgn * fwLen * 0.34, 0.018 * S, -0.045 * S],
            [sgn * fwLen * 0.74, 0.022 * S, -0.105 * S],
            [sgn * fwLen, 0.008 * S, -0.165 * S]
        ];
        const fwStations = [
            { t: 0.0, profile: 'airfoil', thickness: 0.014 * S, chord: 0.11 * S },
            { t: 0.36, profile: 'airfoil', thickness: 0.012 * S, chord: 0.24 * S },
            { t: 0.76, profile: 'airfoil', thickness: 0.009 * S, chord: 0.20 * S },
            { t: 1.0, profile: 'airfoil', thickness: 0.005 * S, chord: 0.055 * S }
        ];
        const fwGeo = makeLoftSurface(fwPath, fwStations, {
            tubularSeg: 12, radialSeg: 8, normalHint: [0, 1, 0], binormalHint: [0, 0, 1], mirrorSide: side
        });
        const fwMesh = markNamedPart(makeMesh(`wasp_forewing_${side}`, fwGeo, matWing, false));
        wingOffset.add(fwMesh);
        fwGeo.dispose();

        // Forewing leading-edge costal spar & secondary radial vein
        const sparPts = [
            [-sgn * 0.02 * S, 0.004 * S, 0.032 * S],
            [sgn * fwLen * 0.36, 0.022 * S, 0.025 * S],
            [sgn * fwLen * 0.78, 0.026 * S, -0.042 * S],
            [sgn * fwLen * 0.98, 0.012 * S, -0.135 * S]
        ];
        const sparGeo = makeTaperedTube(sparPts, [0.014 * S, 0.011 * S, 0.008 * S, 0.004 * S], 10, 6);
        wingOffset.add(makeMesh(`wasp_forewing_spar_${side}`, sparGeo, matDark));
        sparGeo.dispose();

        const veinPts = [
            [sgn * fwLen * 0.18, 0.014 * S, 0.012 * S],
            [sgn * fwLen * 0.52, 0.018 * S, -0.075 * S],
            [sgn * fwLen * 0.82, 0.014 * S, -0.155 * S]
        ];
        const veinGeo = makeTaperedTube(veinPts, [0.008 * S, 0.006 * S, 0.003 * S], 8, 5);
        wingOffset.add(makeMesh(`wasp_forewing_vein_${side}`, veinGeo, matMetal));
        veinGeo.dispose();

        // Hindwing airfoil loft (smaller, swept further aft & slightly below forewing)
        const hwLen = L.wingHalfSpan * 0.68;
        const hwPath = [
            [-sgn * 0.01 * S, -0.022 * S, -0.055 * S],
            [sgn * hwLen * 0.42, -0.016 * S, -0.125 * S],
            [sgn * hwLen * 0.78, -0.018 * S, -0.185 * S],
            [sgn * hwLen, -0.028 * S, -0.235 * S]
        ];
        const hwStations = [
            { t: 0.0, profile: 'airfoil', thickness: 0.010 * S, chord: 0.08 * S },
            { t: 0.44, profile: 'airfoil', thickness: 0.009 * S, chord: 0.155 * S },
            { t: 0.80, profile: 'airfoil', thickness: 0.007 * S, chord: 0.125 * S },
            { t: 1.0, profile: 'airfoil', thickness: 0.004 * S, chord: 0.04 * S }
        ];
        const hwGeo = makeLoftSurface(hwPath, hwStations, {
            tubularSeg: 10, radialSeg: 8, normalHint: [0, 1, 0], binormalHint: [0, 0, 1], mirrorSide: side
        });
        const hwMesh = makeMesh(`wasp_hindwing_${side}`, hwGeo, matWing, false);
        wingOffset.add(hwMesh);
        hwGeo.dispose();
    }

    // ---- 6. Six Articulated Jointed Wasp Legs (3 Pairs: l1..3 / r1..3) ----
    const legPairSpecs = [
        { idx: 1, zCoxa: L.thoraxCenterZ + 0.14 * S, yawBase: 36, kneeOut: 0.22 * S, kneeY: -0.08 * S, kneeZ: 0.10 * S, footOut: 0.17 * S, footY: -0.32 * S, footZ: 0.22 * S },
        { idx: 2, zCoxa: L.thoraxCenterZ + 0.01 * S, yawBase: 8, kneeOut: 0.26 * S, kneeY: -0.09 * S, kneeZ: -0.02 * S, footOut: 0.23 * S, footY: -0.35 * S, footZ: -0.06 * S },
        { idx: 3, zCoxa: L.thoraxCenterZ - 0.11 * S, yawBase: -28, kneeOut: 0.28 * S, kneeY: -0.06 * S, kneeZ: -0.14 * S, footOut: 0.24 * S, footY: -0.38 * S, footZ: -0.34 * S }
    ];

    for (const pair of legPairSpecs) {
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const coxaPos = [sgn * L.thoraxRx * 0.62, -L.thoraxRy * 0.68, pair.zCoxa];
            const kneePos = [coxaPos[0] + sgn * pair.kneeOut, coxaPos[1] + pair.kneeY, coxaPos[2] + pair.kneeZ];
            const footPos = [coxaPos[0] + sgn * pair.footOut, coxaPos[1] + pair.footY, coxaPos[2] + pair.footZ];

            const leg = buildMechanicalLeg(`leg_${side}${pair.idx}`, bodyOffset, {
                coxaPos, kneePos, footPos,
                yawDeg: sgn * pair.yawBase,
                includeFemurPivot: true,
                includeAnklePivot: false,
                coxaAxes: ['y', 'z'],
                coxaLimitsDeg: { y: [-25, 25], z: [-25, 25] },
                femurLimitsDeg: { x: [-40, 40] },
                kneeLimitsDeg: { x: [-65, 35] }
            });
            markNamedPart(leg.coxaPivot);

            const coxaBallGeo = makeSmoothBlob(0.032 * S, { wSeg: 8, hSeg: 6, amp: 0.04, seed: pair.idx });
            leg.coxaPivot.add(makeMesh(`wasp_coxa_${side}${pair.idx}`, coxaBallGeo, matDark));
            coxaBallGeo.dispose();

            const fEnd = leg.femurEndLocal;
            const femurGeo = makeTaperedTube(
                [[0, 0, 0], [fEnd[0] * 0.5, fEnd[1] * 0.5 + 0.015 * S, fEnd[2] * 0.5], fEnd],
                [0.024 * S, 0.028 * S, 0.018 * S], 8, 6
            );
            leg.femurHost.add(makeMesh(`wasp_femur_${side}${pair.idx}`, femurGeo, matDark));
            femurGeo.dispose();

            const kneeBallGeo = makeSmoothBlob(0.022 * S, { wSeg: 7, hSeg: 6, amp: 0.03, seed: pair.idx + 10 });
            leg.kneePivot.add(makeMesh(`wasp_knee_${side}${pair.idx}`, kneeBallGeo, matPrimary));
            kneeBallGeo.dispose();

            const tEnd = leg.footEndLocal;
            const tibiaGeo = makeTaperedTube(
                [[0, 0, 0], [tEnd[0] * 0.55, tEnd[1] * 0.55, tEnd[2] * 0.55], tEnd],
                [0.018 * S, 0.014 * S, 0.007 * S], 8, 6
            );
            leg.kneePivot.add(makeMesh(`wasp_tibia_${side}${pair.idx}`, tibiaGeo, matPrimary));
            tibiaGeo.dispose();

            const clawGeo = makeTaperedTube(
                [tEnd, [tEnd[0], tEnd[1] - 0.032 * S, tEnd[2] + 0.022 * S]],
                [0.007 * S, 0.0025 * S], 5, 5
            );
            leg.kneePivot.add(makeMesh(`wasp_tarsus_${side}${pair.idx}`, clawGeo, matDark));
            clawGeo.dispose();
        }
    }

    // ---- 7. Sockets & Analytical Colliders ----
    addSocket('head_top', headPivot, [0, L.headH * 0.54, L.headLen * 0.24], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', face?.jawPivot || headPivot, face?.jawMouthAnchorLocal || [0, -0.06 * S, L.headLen * 0.72], [0, 0, 0], { accepts: ['vfx_breath'] });
    addSocket('custom_stinger_fx', tail3Bone, [0, -0.02 * S, -segLen * 0.80 - L.stingerLen], [0, Math.PI, 0], { accepts: ['vfx_impact', 'vfx_trail'] });

    addAutoCollider(thoraxMesh, { name: 'col_wasp_thorax', type: 'capsule', axis: 'z', parentNode: bodyOffset, layer: 'creature' });
    addAutoCollider(tail1Bone, { name: 'col_wasp_abdomen', type: 'capsule', axis: 'z', parentNode: tail1Bone, layer: 'creature' });
    addAutoCollider(wingElbows.l, { name: 'col_wasp_wing_l', type: 'box', parentNode: wingElbows.l, layer: 'creature' });
    addAutoCollider(wingElbows.r, { name: 'col_wasp_wing_r', type: 'box', parentNode: wingElbows.r, layer: 'creature' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked',
        rigMetrics: {
            wingSpan: Number(L.wingSpan.toFixed(4)),
            tailLength: Number(L.abdomenLen.toFixed(4)),
            legLength: Number(L.legLen.toFixed(4)),
            hipHeight: Number(L.hipH.toFixed(4)),
            stridePhaseCount: 6
        }
    });
}