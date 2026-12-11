// Asset: lobster | Pack: underwater | OpenPoly3D V1.0 Recipe
// Royal Reef Lobster — benthic multiped crustacean with asymmetric crusher/ripper claws,
// 8 articulated walking legs, segmented skinned swimming tail + 5-blade fan, and stalked vinyl eyes.

export const meta = {
    id: 'lobster',
    name: 'Royal Reef Lobster',
    pack: 'underwater',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'ground', clearanceRadius: 0.95, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['benthic_walker', 'claw_pinch', 'tail_swim_burst'],
    sceneTags: ['underwater', 'lobster', 'crustacean', 'reef', 'creature', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crimson_reef', options: ['crimson_reef', 'cobalt_blue', 'golden_calico', 'abyssal_jade'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        clawScale: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.30, step: 0.05 },
        antennaLength: { type: 'number', group: 'proportion', default: 1.0, min: 0.65, max: 1.35, step: 0.10 },
        carapaceStyle: { type: 'select', group: 'structure', default: 'spiny_reef', options: ['smooth_classic', 'spiny_reef', 'crowned_king'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Royal Reef Lobster', values: { colorway: 'crimson_reef', accentColor: '', clawScale: 1.0, antennaLength: 1.0, carapaceStyle: 'spiny_reef', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Juvenile Cobalt', values: { colorway: 'cobalt_blue', accentColor: '', clawScale: 0.75, antennaLength: 0.65, carapaceStyle: 'smooth_classic', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Golden Reef Sovereign', values: { colorway: 'golden_calico', accentColor: '', clawScale: 1.30, antennaLength: 1.35, carapaceStyle: 'crowned_king', nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Bioluminescent Depths', values: { colorway: 'abyssal_jade', accentColor: '#00E5FF', clawScale: 1.05, antennaLength: 1.10, carapaceStyle: 'spiny_reef', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Crowned Sapphire Crusher', values: { colorway: 'cobalt_blue', accentColor: '#FF9E2C', clawScale: 1.20, antennaLength: 0.85, carapaceStyle: 'crowned_king', nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['king_crab', 'coral_reef_arch', 'hermit_crab_chest', 'sunken_lobster_trap'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, lodSeg,
        makeMat, makeMesh, makeGroup, makeBonePivot, mountPivotAtLocal, makeOffsetGroup,
        createCreatureTorsoSpec, buildCreatureTail, buildMechanicalLeg, buildStylizedEye,
        makeLoftSurface, makeTaperedTube, makeCurvedPatch, makeLatheProfile, makeRoundedBox, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crimson_reef', 'cobalt_blue', 'golden_calico', 'abyssal_jade'], 'crimson_reef');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const clawScale = clamp(options.clawScale, 0.75, 1.30, 1.0);
    const antennaLength = clamp(options.antennaLength, 0.65, 1.35, 1.0);
    const carapaceStyle = pick(options.carapaceStyle, ['smooth_classic', 'spiny_reef', 'crowned_king'], 'spiny_reef');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, clawScale, antennaLength, carapaceStyle, nightMode, scale: S });

    const PALETTES = {
        crimson_reef: { shell: '#C83228', belly: '#F3C9A6', trim: '#7A1C1A', tip: '#EB6B34', teeth: '#F4ECDC', brass: '#D4A24C', glow: '#00E5FF' },
        cobalt_blue: { shell: '#2255A4', belly: '#B8D4EE', trim: '#142D5C', tip: '#4A95E6', teeth: '#EDF4FA', brass: '#D4A24C', glow: '#00E5FF' },
        golden_calico: { shell: '#D9822B', belly: '#F8E3B4', trim: '#7D3E14', tip: '#F2B93B', teeth: '#FAF2E1', brass: '#D4A24C', glow: '#FF9E2C' },
        abyssal_jade: { shell: '#1E6B5A', belly: '#A4D9C6', trim: '#113B33', tip: '#3FAF8F', teeth: '#E9F5F0', brass: '#C89B4B', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.crimson_reef;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        bodyY: 0.23 * S,
        carapaceLen: 0.56 * S,
        halfL: 0.28 * S,
        chestRx: 0.185 * S,
        chestRy: 0.148 * S,
        tailLen: 0.56 * S,
        clawScale,
        antennaLength,
        rostrumLen: 0.20 * S,
        rFootTip: 0.011 * S,
        hasSpines: carapaceStyle === 'spiny_reef' || carapaceStyle === 'crowned_king',
        hasCrown: carapaceStyle === 'crowned_king'
    });

    const matShell = makeMat('mat_lobster_shell', 'primary_surface', {
        color: pal.shell, roughness: 0.32, metalness: 0.06,
        clearcoat: 0.32, clearcoatRoughness: 0.22, microKind: 'scales'
    });
    const matBelly = makeMat('mat_lobster_belly', 'organic_skin', {
        color: pal.belly, roughness: 0.58, metalness: 0.02, microKind: 'hide_wrinkle'
    });
    const matTrim = makeMat('mat_lobster_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.44, metalness: 0.06, microKind: 'horn_bone'
    });
    const matTip = makeMat('mat_lobster_tip', 'cloth_accent', {
        color: pal.tip, roughness: 0.36, metalness: 0.04
    });
    const matTeeth = makeMat('mat_lobster_teeth', 'stone_mineral', {
        color: pal.teeth, roughness: 0.84, metalness: 0.02
    });
    const matBrass = makeMat('mat_lobster_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matGlow = makeMat('mat_lobster_glow', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const matCarapaceDecal = makeCanvasDecal('mat_lobster_carapace_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = 'rgba(255, 246, 229, 0.28)';
        ctx.lineWidth = Math.max(4, w * 0.022);
        ctx.beginPath();
        ctx.moveTo(w * 0.50, h * 0.12);
        ctx.lineTo(w * 0.50, h * 0.88);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(w * 0.50, h * 0.44, w * 0.26, Math.PI * 0.18, Math.PI * 0.82);
        ctx.stroke();
        ctx.fillStyle = 'rgba(255, 224, 178, 0.22)';
        for (const [fx, fy, fr] of [[0.32, 0.30, 0.05], [0.68, 0.30, 0.05], [0.28, 0.62, 0.06], [0.72, 0.62, 0.06], [0.36, 0.78, 0.04], [0.64, 0.78, 0.04]]) {
            ctx.beginPath();
            ctx.arc(w * fx, h * fy, w * fr, 0, Math.PI * 2);
            ctx.fill();
        }
    }, { size: 256, roughness: 0.36, metalness: 0.04, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crimson_reef;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_lobster_shell) matByName.mat_lobster_shell.color.set(p.shell);
        if (matByName.mat_lobster_belly) matByName.mat_lobster_belly.color.set(p.belly);
        if (matByName.mat_lobster_trim) matByName.mat_lobster_trim.color.set(p.trim);
        if (matByName.mat_lobster_tip) matByName.mat_lobster_tip.color.set(p.tip);
        if (matByName.mat_lobster_teeth) matByName.mat_lobster_teeth.color.set(p.teeth);
        if (matByName.mat_lobster_brass) matByName.mat_lobster_brass.color.set(p.brass);
        if (matByName.mat_lobster_glow) {
            matByName.mat_lobster_glow.color.set(g);
            setDayEmissive(matByName.mat_lobster_glow, g, 0.25);
            setNightEmissive(matByName.mat_lobster_glow, g, 1.65);
        }
    });

    // 1. Primary Root & Cephalothorax Carapace
    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.bodyY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-16, 16], y: [-25, 25], z: [-14, 14] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.carapaceLen, L.chestRx, L.chestRy, 0.92, 0.84, 0.018 * S, {
        dorsalRidge: 0.08, sternalKeel: 0.05, bellyFlat: 0.30
    });
    const carapaceMesh = markNamedPart(makeMesh('lobster_carapace', torsoSpec.makeTorsoGeo({ tubularSeg: lodSeg(16, 10), radialSeg: lodSeg(16, 10) }), matShell));
    bodyPivot.add(carapaceMesh);

    const sMid = torsoSpec.evalAtZ(0);
    const sFront = torsoSpec.evalAtZ(L.halfL * 0.60);
    const sRear = torsoSpec.evalAtZ(-L.halfL * 0.60);

    // Dorsal carapace decal markings
    mountSurfaceDecal('lobster_carapace_markings', carapaceMesh, matCarapaceDecal, [L.chestRx * 1.42, L.carapaceLen * 0.62], {
        face: '+y', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: bodyPivot
    });

    // Ventral cream sternum plate
    const bellyGeo = makeCurvedPatch(sMid.rx * 1.18, L.carapaceLen * 0.64, 0.012 * S, 1 / (sMid.rx * 1.25), 0, { oval: 0.84 });
    const bellyMesh = makeMesh('lobster_sternum', bellyGeo, matBelly);
    bellyMesh.rotation.x = Math.PI * 0.5;
    bellyMesh.position.set(0, sMid.botY + 0.005 * S, 0);
    bodyPivot.add(bellyMesh);
    bellyGeo.dispose();

    // Raised cervical collar groove across mid-carapace
    const groovePts = [];
    for (let i = 0; i <= 8; i++) {
        const ang = (-0.58 + (i / 8) * 1.16) * Math.PI;
        const zGroove = 0.04 * S - Math.abs(Math.sin(ang)) * 0.06 * S;
        groovePts.push(torsoSpec.evalSurfaceAt(zGroove, ang, 0.004 * S));
    }
    const grooveGeo = makeTaperedTube(groovePts, [0.007 * S, 0.012 * S, 0.015 * S, 0.012 * S, 0.007 * S], lodSeg(12, 8), 6, { profile: 'd_trim' });
    bodyPivot.add(makeMesh('lobster_cervical_groove', grooveGeo, matTrim));
    grooveGeo.dispose();

    // Dorsal carapace spines & bioluminescent pearls
    const dorsalZs = [0.16, 0.06, -0.05, -0.15];
    for (let i = 0; i < dorsalZs.length; i++) {
        const zPos = dorsalZs[i] * S;
        const topPt = torsoSpec.evalSurfaceAt(zPos, 0, -0.006 * S);
        if (L.hasSpines) {
            const spH = (0.040 - i * 0.004) * S;
            const spGeo = makeLatheProfile([[0, 0], [0.015 * S, 0.005 * S], [0.008 * S, spH * 0.60], [0, spH]], 6);
            const sp = makeMesh(`lobster_dorsal_spine_${i + 1}`, spGeo, matTrim);
            sp.position.set(topPt[0], topPt[1], topPt[2]);
            sp.rotation.x = -0.35;
            bodyPivot.add(sp);
            spGeo.dispose();
        }
        for (const sgn of [-1, 1]) {
            const spotPt = torsoSpec.evalSurfaceAt(zPos, sgn * 0.42, 0.003 * S);
            const spot = makeMesh(`lobster_bio_spot_${i + 1}_${sgn > 0 ? 'l' : 'r'}`, new THREE.SphereGeometry(0.012 * S, 8, 6), matGlow, false);
            spot.position.set(spotPt[0], spotPt[1], spotPt[2]);
            spot.scale.set(1.0, 0.55, 1.3);
            bodyPivot.add(spot);
        }
    }

    // Hero Asymmetry Accent: Reef Barnacle Cluster on Left-Rear Carapace Flank
    if (L.hasSpines) {
        const barnPt = torsoSpec.evalSurfaceAt(-L.halfL * 0.48, 0.58, -0.004 * S);
        const barnGroup = makeGroup('lobster_barnacle_cluster');
        barnGroup.position.set(barnPt[0], barnPt[1], barnPt[2]);
        barnGroup.rotation.set(-0.18, 0.25, -0.45);
        for (const [bx, bz, br, bh] of [[0, 0, 0.026 * S, 0.024 * S], [0.024 * S, 0.015 * S, 0.018 * S, 0.017 * S], [-0.018 * S, 0.018 * S, 0.015 * S, 0.014 * S]]) {
            const bGeo = makeLatheProfile([[0, 0], [br, 0.002 * S], [br * 0.72, bh], [br * 0.35, bh * 0.82], [0, bh * 0.72]], 7);
            const bm = makeMesh(`lobster_barnacle_${Math.round(br * 1000)}`, makeFaceted(bGeo), matTeeth);
            bm.position.set(bx, 0, bz);
            barnGroup.add(bm);
        }
        bodyPivot.add(barnGroup);
    }

    // Crowned King Variant: Sculpted Sunken Brass Coronet on Carapace Crown
    if (L.hasCrown) {
        const crownPt = torsoSpec.evalSurfaceAt(0.09 * S, 0, -0.008 * S);
        const crownGroup = markNamedPart(makeGroup('lobster_royal_crown'));
        crownGroup.position.set(crownPt[0], crownPt[1], crownPt[2]);
        crownGroup.rotation.set(0.14, 0, -0.08);
        const rCrown = 0.056 * S;
        const bandGeo = makeLatheProfile([
            [rCrown * 0.88, 0], [rCrown, 0.004 * S], [rCrown * 1.05, 0.032 * S],
            [rCrown * 0.88, 0.032 * S], [rCrown * 0.84, 0]
        ], 12);
        crownGroup.add(makeMesh('lobster_crown_band', bandGeo, matBrass));
        bandGeo.dispose();
        for (let k = 0; k < 5; k++) {
            const ang = (k / 5) * Math.PI * 2;
            const prongGeo = makeLatheProfile([[0, 0], [0.012 * S, 0.004 * S], [0.005 * S, 0.038 * S], [0, 0.044 * S]], 6);
            const prong = makeMesh(`lobster_crown_prong_${k + 1}`, prongGeo, matBrass);
            prong.position.set(Math.sin(ang) * rCrown * 0.95, 0.028 * S, Math.cos(ang) * rCrown * 0.95);
            crownGroup.add(prong);
            prongGeo.dispose();
            const gem = makeMesh(`lobster_crown_gem_${k + 1}`, makeFaceted(new THREE.OctahedronGeometry(0.010 * S, 0)), matGlow, false);
            gem.position.set(Math.sin(ang) * rCrown * 1.02, 0.018 * S, Math.cos(ang) * rCrown * 1.02);
            crownGroup.add(gem);
        }
        bodyPivot.add(crownGroup);
    }

    // 2. Head / Rostrum, Stalked Glossy Vinyl Eyes, Sweeping Antennae & Mouthparts
    const headPivot = markNamedPart(makeBonePivot('head_pivot', bodyPivot, [0, 0.015 * S, L.halfL - 0.04 * S], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-15, 18], y: [-24, 24], z: [-10, 10] }
    }));

    // Pointed armored rostrum extending +Z
    const rostrumGeo = makeLoftSurface(
        [[0, 0.02 * S, -0.02 * S], [0, 0.035 * S, L.rostrumLen * 0.45], [0, 0.052 * S, L.rostrumLen]],
        [
            { t: 0, profile: 'd_trim', scaleX: 0.068 * S, scaleY: 0.095 * S },
            { t: 0.55, profile: 'd_trim', scaleX: 0.042 * S, scaleY: 0.056 * S },
            { t: 1.0, profile: 'd_trim', scaleX: 0.012 * S, scaleY: 0.014 * S }
        ],
        { tubularSeg: 10, radialSeg: 10, normalHint: [0, 1, 0], binormalHint: [1, 0, 0] }
    );
    headPivot.add(markNamedPart(makeMesh('lobster_rostrum', rostrumGeo, matShell)));
    rostrumGeo.dispose();

    // Supra-orbital rostrum spines + stalked vinyl eyes + sweeping antennae
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        // Eye stalk + glossy vinyl eye
        const stalkGeo = makeTaperedTube(
            [[sgn * 0.042 * S, 0.030 * S, 0.020 * S], [sgn * 0.080 * S, 0.072 * S, 0.068 * S], [sgn * 0.096 * S, 0.096 * S, 0.092 * S]],
            [0.020 * S, 0.015 * S, 0.018 * S], 8, 8
        );
        headPivot.add(makeMesh(`lobster_eyestalk_${side}`, stalkGeo, matTrim));
        stalkGeo.dispose();

        const eyeRingGeo = new THREE.TorusGeometry(0.020 * S, 0.005 * S, 6, 12);
        const eyeRing = makeMesh(`lobster_eye_ring_${side}`, eyeRingGeo, matGlow, false);
        eyeRing.position.set(sgn * 0.094 * S, 0.094 * S, 0.090 * S);
        eyeRing.rotation.set(0.45, sgn * 0.40, 0);
        headPivot.add(eyeRing);
        eyeRingGeo.dispose();

        const eyeRes = buildStylizedEye(`lobster_eye_${side}`, {
            radius: 0.032 * S, irisColor: '#141B24', scleraColor: '#263240',
            pupilShape: 'round', highlightStyle: 'anime_dual', showLash: false, showEyelid: false
        });
        eyeRes.group.position.set(sgn * 0.104 * S, 0.106 * S, 0.102 * S);
        eyeRes.group.rotation.set(-0.18, sgn * 0.34, 0);
        headPivot.add(eyeRes.group);

        // Long sweeping primary antenna
        const antL = L.antennaLength;
        const antPts = [
            [sgn * 0.055 * S, 0.005 * S, 0.025 * S],
            [sgn * 0.15 * S, 0.045 * S, (0.14 + 0.06 * antL) * S],
            [sgn * (0.28 + 0.08 * antL) * S, (0.13 + 0.05 * antL) * S, (0.04 + 0.04 * antL) * S],
            [sgn * (0.34 + 0.16 * antL) * S, (0.20 + 0.08 * antL) * S, (-0.18 - 0.14 * antL) * S],
            [sgn * (0.30 + 0.18 * antL) * S, (0.17 + 0.06 * antL) * S, (-0.42 - 0.22 * antL) * S]
        ];
        const antGeo = makeTaperedTube(antPts, [0.018 * S, 0.013 * S, 0.009 * S, 0.006 * S, 0.003 * S], lodSeg(16, 10), 6);
        headPivot.add(markNamedPart(makeMesh(`lobster_antenna_${side}`, antGeo, matTip)));
        antGeo.dispose();

        // Short forward antennule
        const feelerGeo = makeTaperedTube(
            [[sgn * 0.026 * S, 0.004 * S, 0.050 * S], [sgn * 0.060 * S, 0.012 * S, 0.155 * S], [sgn * 0.095 * S, 0.006 * S, 0.245 * S]],
            [0.008 * S, 0.005 * S, 0.0025 * S], 8, 5
        );
        headPivot.add(makeMesh(`lobster_antennule_${side}`, feelerGeo, matTrim));
        feelerGeo.dispose();
    }

    // Articulated Mouthparts (jaw_pivot)
    const jawPivot = markNamedPart(mountPivotAtLocal('jaw_pivot', headPivot, [0, -0.045 * S, 0.045 * S], {
        role: 'jaw_chomp', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-12, 32] }
    }));
    const mouthBaseGeo = makeRoundedBox(0.085 * S, 0.042 * S, 0.075 * S, 0.014 * S, { segments: 2 });
    const mouthBase = makeMesh('lobster_mandible_plate', mouthBaseGeo, matBelly);
    mouthBase.position.set(0, -0.012 * S, 0.022 * S);
    jawPivot.add(mouthBase);
    mouthBaseGeo.dispose();
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const palpGeo = makeTaperedTube([[sgn * 0.032 * S, -0.005 * S, 0.020 * S], [sgn * 0.048 * S, -0.028 * S, 0.072 * S], [sgn * 0.026 * S, -0.040 * S, 0.115 * S]], [0.011 * S, 0.008 * S, 0.004 * S], 6, 5);
        jawPivot.add(makeMesh(`lobster_maxilliped_${side}`, palpGeo, matTip));
        palpGeo.dispose();
    }

    // 3. Massive Asymmetric Articulated Chelipeds (Left = Crusher Claw, Right = Ripper Claw)
    const clawRoots = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const isCrusher = side === 'l';
        const cS = L.clawScale * S;
        const palmW = (isCrusher ? 0.125 : 0.095) * cS;
        const palmH = (isCrusher ? 0.072 : 0.056) * cS;
        const palmLen = (isCrusher ? 0.30 : 0.33) * cS;

        const shoulderPt = torsoSpec.evalSurfaceAt(L.halfL * 0.64, sgn * 1.92, -0.018 * S);
        const clawPivot = markNamedPart(mountPivotAtLocal(`claw_${side}_pivot`, bodyPivot, shoulderPt, {
            role: 'claw_shoulder', order: 'XYZ', axes: ['y', 'z'],
            limitsDeg: { y: [-28, 28], z: [-22, 22] }
        }));
        clawRoots[side] = clawPivot;

        // Merus (upper arm) extending outward & forward
        const elbowLocal = [sgn * 0.145 * cS, -0.025 * cS, 0.135 * cS];
        const merusGeo = makeTaperedTube(
            [[0, 0, 0], [sgn * 0.075 * cS, -0.006 * cS, 0.068 * cS], elbowLocal],
            [0.036 * cS, 0.044 * cS, 0.040 * cS], 8, 8
        );
        clawPivot.add(makeMesh(`lobster_claw_merus_${side}`, merusGeo, matShell));
        merusGeo.dispose();

        // Carpus (elbow joint)
        const elbowPivot = markNamedPart(mountPivotAtLocal(`claw_${side}_elbow_pivot`, clawPivot, elbowLocal, {
            role: 'claw_elbow', order: 'XYZ', axes: ['x', 'y'],
            limitsDeg: { x: [-20, 28], y: [-32, 32] }
        }));
        const carpusMesh = makeMesh(`lobster_claw_carpus_${side}`, new THREE.SphereGeometry(0.046 * cS, 10, 8), matTrim);
        carpusMesh.scale.set(1.05, 0.86, 1.20);
        elbowPivot.add(carpusMesh);

        // Forearm offset angles claws naturally inward in a ready combat pose
        const clawOffset = makeOffsetGroup(elbowPivot, `claw_${side}_pose_offset`, {
            rot: [0.06, -sgn * 0.28, -sgn * 0.08],
            pos: [0, 0, 0]
        });

        // Propodus (massive bulbous palm + fixed outer finger)
        const palmGeo = makeLoftSurface(
            [[0, 0, 0], [sgn * 0.015 * cS, 0.008 * cS, palmLen * 0.34], [sgn * 0.012 * cS, 0.004 * cS, palmLen * 0.62], [-sgn * 0.008 * cS, 0, palmLen]],
            [
                { t: 0, profile: 'circle', scaleX: 0.038 * cS, scaleY: 0.034 * cS },
                { t: 0.34, profile: 'd_trim', scaleX: palmW * 0.92, scaleY: palmH },
                { t: 0.62, profile: 'd_trim', scaleX: palmW * 0.62, scaleY: palmH * 0.72 },
                { t: 1.0, profile: 'circle', scaleX: 0.015 * cS, scaleY: 0.013 * cS }
            ],
            { tubularSeg: lodSeg(14, 10), radialSeg: lodSeg(12, 8), normalHint: [1, 0, 0], binormalHint: [0, 1, 0] }
        );
        clawOffset.add(markNamedPart(makeMesh(`lobster_claw_palm_${side}`, palmGeo, matShell)));
        palmGeo.dispose();

        // Bright coral/gold tip cap on fixed finger
        const fixedTipGeo = makeLatheProfile([[0, 0], [0.020 * cS, 0.005 * cS], [0.012 * cS, 0.042 * cS], [0, 0.056 * cS]], 8);
        const fixedTip = makeMesh(`lobster_claw_tip_${side}`, fixedTipGeo, matTip);
        fixedTip.position.set(-sgn * 0.005 * cS, 0, palmLen * 0.88);
        fixedTip.rotation.set(Math.PI * 0.5, 0, sgn * 0.14);
        clawOffset.add(fixedTip);
        fixedTipGeo.dispose();

        // Hinged movable inner pincer (dactyl)
        const pincerAnchor = [-sgn * palmW * 0.44, 0.004 * cS, palmLen * 0.44];
        const pincerPivot = markNamedPart(mountPivotAtLocal(`claw_${side}_pincer_pivot`, clawOffset, pincerAnchor, {
            role: 'claw_pincer', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: isCrusher ? [-12, 34] : [-34, 12] }
        }));
        const pincerOffset = makeOffsetGroup(pincerPivot, `claw_${side}_pincer_open`, { rot: [0, -sgn * 0.24, 0] });
        const dactylLen = palmLen * 0.58;
        const dactylGeo = makeLoftSurface(
            [[0, 0, 0], [-sgn * 0.014 * cS, 0.004 * cS, dactylLen * 0.50], [sgn * 0.018 * cS, 0, dactylLen]],
            [
                { t: 0, profile: 'circle', scaleX: 0.032 * cS, scaleY: 0.026 * cS },
                { t: 0.5, profile: 'd_trim', scaleX: (isCrusher ? 0.034 : 0.026) * cS, scaleY: 0.024 * cS },
                { t: 1.0, profile: 'circle', scaleX: 0.010 * cS, scaleY: 0.009 * cS }
            ],
            { tubularSeg: 10, radialSeg: 8, normalHint: [1, 0, 0], binormalHint: [0, 1, 0] }
        );
        pincerOffset.add(makeMesh(`lobster_claw_dactyl_${side}`, dactylGeo, matTip));
        dactylGeo.dispose();

        // Crusher molars (3 chunky rounded teeth) vs Ripper serrations (4 sharp teeth)
        const toothCount = isCrusher ? 3 : 4;
        for (let t = 0; t < toothCount; t++) {
            const frac = 0.25 + (t / toothCount) * 0.55;
            const rTooth = (isCrusher ? 0.014 - t * 0.002 : 0.008) * cS;
            const toothGeo = isCrusher
                ? new THREE.SphereGeometry(rTooth, 7, 6)
                : makeLatheProfile([[0, 0], [rTooth, 0.002 * cS], [0, rTooth * 1.9]], 5);
            const tooth = makeMesh(`lobster_claw_tooth_${side}_${t + 1}`, toothGeo, matTeeth);
            tooth.position.set(sgn * (isCrusher ? 0.018 : 0.012) * cS, 0, dactylLen * frac);
            if (!isCrusher) tooth.rotation.z = -sgn * Math.PI * 0.5;
            pincerOffset.add(tooth);
            toothGeo.dispose();
        }
    }

    // 4. Eight Articulated Walking Legs (4 pairs: leg_l1..4, leg_r1..4) planted flat on y = 0
    const legSpecsZ = [
        { z: 0.135 * S, sweepZ: 0.075 * S, kneeOut: 0.135 * S, footOut: 0.235 * S, hasMiniPincer: true },
        { z: 0.045 * S, sweepZ: 0.025 * S, kneeOut: 0.145 * S, footOut: 0.250 * S, hasMiniPincer: true },
        { z: -0.045 * S, sweepZ: -0.030 * S, kneeOut: 0.140 * S, footOut: 0.240 * S, hasMiniPincer: false },
        { z: -0.135 * S, sweepZ: -0.085 * S, kneeOut: 0.125 * S, footOut: 0.215 * S, hasMiniPincer: false }
    ];
    let frontLegLen = 0;
    let rearLegLen = 0;
    let avgLegLen = 0;

    for (let i = 0; i < legSpecsZ.length; i++) {
        const cfg = legSpecsZ[i];
        const slice = torsoSpec.evalAtZ(cfg.z);
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const coxaPos = [sgn * (slice.rx - 0.022 * S), -0.052 * S, cfg.z];
            const kneePos = [sgn * (slice.rx + cfg.kneeOut), 0.028 * S, cfg.z + cfg.sweepZ * 0.45];
            const footPos = [sgn * (slice.rx + cfg.footOut), -L.bodyY + L.rFootTip, cfg.z + cfg.sweepZ];

            const leg = buildMechanicalLeg(`leg_${side}${i + 1}`, bodyPivot, {
                coxaPos, kneePos, footPos,
                includeFemurPivot: true, includeAnklePivot: false,
                coxaAxes: ['y', 'z'],
                coxaLimitsDeg: { y: [-24, 24], z: [-18, 24] },
                femurLimitsDeg: { x: [-28, 28] },
                kneeLimitsDeg: { x: [-36, 36] }
            });
            if (i === 0) frontLegLen = leg.legLength;
            if (i === legSpecsZ.length - 1) rearLegLen = leg.legLength;
            avgLegLen += leg.legLength / 8;

            // Sculpted curved chitin femur
            const fEnd = leg.femurEndLocal;
            const femurGeo = makeTaperedTube(
                [[0, 0, 0], [fEnd[0] * 0.5, fEnd[1] * 0.5 + 0.016 * S, fEnd[2] * 0.5], fEnd],
                [0.019 * S, 0.022 * S, 0.017 * S], 7, 6
            );
            leg.femurHost.add(makeMesh(`lobster_leg_femur_${side}${i + 1}`, femurGeo, matShell));
            femurGeo.dispose();

            // Rounded knee knuckle
            const kneeCap = makeMesh(`lobster_leg_knee_${side}${i + 1}`, new THREE.SphereGeometry(0.020 * S, 7, 6), matTrim);
            leg.kneePivot.add(kneeCap);

            // Curved tibia-tarsus tapering down to ground-contact tip
            const tEnd = leg.footEndLocal;
            const tibiaGeo = makeTaperedTube(
                [[0, 0, 0], [tEnd[0] * 0.52, tEnd[1] * 0.46, tEnd[2] * 0.52], tEnd],
                [0.016 * S, 0.013 * S, L.rFootTip], 7, 6
            );
            leg.kneePivot.add(makeMesh(`lobster_leg_tibia_${side}${i + 1}`, tibiaGeo, matTip));
            tibiaGeo.dispose();

            // Foot tip / mini-pincer on front 2 pairs
            const tipCap = makeMesh(`lobster_leg_foot_${side}${i + 1}`, new THREE.SphereGeometry(L.rFootTip * 1.12, 6, 5), matTrim);
            tipCap.position.set(tEnd[0], tEnd[1], tEnd[2]);
            leg.kneePivot.add(tipCap);

            if (cfg.hasMiniPincer) {
                const miniClawGeo = makeLatheProfile([[0, 0], [0.007 * S, 0.003 * S], [0, 0.028 * S]], 5);
                const miniClaw = makeMesh(`lobster_leg_miniclaw_${side}${i + 1}`, miniClawGeo, matTeeth);
                miniClaw.position.set(tEnd[0], tEnd[1] + 0.012 * S, tEnd[2]);
                miniClaw.rotation.set(0.45, 0, -sgn * 0.35);
                leg.kneePivot.add(miniClaw);
                miniClawGeo.dispose();
            }
        }
    }

    // 5. Segmented Skinned Abdomen Tail + Overlapping Armor Tergites + 5-Blade Tail Fan
    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matShell, {
        scale: S, style: 'aquatic_propulsion', name: 'lobster_abdomen_core',
        length: L.tailLen, droopY: -0.055 * S,
        rMid: 0.095 * S, rTip: 0.048 * S, aspect: 0.78,
        boneCount: 3, bonePrefix: 'tail',
        limitsDeg: { x: [-38, 16], y: [-24, 24] }
    });
    markNamedPart(tailRes.tailPivot);
    for (let bi = 0; bi < tailRes.bones.length; bi++) {
        const b = tailRes.bones[bi];
        registerJoint(b, {
            role: 'tail_swim', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'],
            limitsDeg: { x: [-38, 16], y: [-24, 24] }
        });
        // Sculpted overlapping dorsal armor tergite plate per tail bone (rich top_down & back_34 silhouette)
        const tW = (0.24 - bi * 0.042) * S;
        const tLen = (0.145 - bi * 0.014) * S;
        const tCurve = 1 / (tW * 0.62);
        const plateGeo = makeCurvedPatch(tW, tLen, 0.014 * S, tCurve, 0.15, { segX: 8, segY: 4, oval: 0.40 });
        const plate = makeMesh(`lobster_tail_tergite_${bi + 1}`, plateGeo, bi % 2 === 0 ? matShell : matTrim);
        plate.rotation.x = -Math.PI * 0.5;
        plate.position.set(0, (0.082 - bi * 0.015) * S, -tLen * 0.40);
        b.add(plate);
        plateGeo.dispose();

        // Bioluminescent dorsal node on each tail segment
        const tailGem = makeMesh(`lobster_tail_node_${bi + 1}`, new THREE.SphereGeometry((0.013 - bi * 0.0015) * S, 8, 6), matGlow, false);
        tailGem.position.set(0, (0.096 - bi * 0.016) * S, -tLen * 0.42);
        tailGem.scale.set(1.2, 0.5, 1.0);
        b.add(tailGem);
    }

    // 5-Blade Spreading Tail Fan (Central Telson + 2 Inner Uropods + 2 Outer Uropods)
    const fanGroup = markNamedPart(makeGroup('lobster_tail_fan'));
    fanGroup.position.set(0, 0.005 * S, 0.025 * S); // overlaps tipBone smoothly
    const fanSpecs = [
        { name: 'telson', yaw: 0, len: 0.165 * S, w: 0.088 * S, yOff: 0.008 * S, mat: matShell },
        { name: 'uropod_in_l', yaw: 0.42, len: 0.158 * S, w: 0.074 * S, yOff: 0.002 * S, mat: matTip },
        { name: 'uropod_in_r', yaw: -0.42, len: 0.158 * S, w: 0.074 * S, yOff: 0.002 * S, mat: matTip },
        { name: 'uropod_out_l', yaw: 0.82, len: 0.148 * S, w: 0.068 * S, yOff: -0.004 * S, mat: matTrim },
        { name: 'uropod_out_r', yaw: -0.82, len: 0.148 * S, w: 0.068 * S, yOff: -0.004 * S, mat: matTrim }
    ];
    for (const fs of fanSpecs) {
        const bladeGeo = makeLoftSurface(
            [[0, 0, 0], [0, 0.004 * S, -fs.len * 0.55], [0, -0.004 * S, -fs.len]],
            [
                { t: 0, profile: 'd_trim', scaleX: fs.w * 0.36, scaleY: 0.018 * S },
                { t: 0.55, profile: 'd_trim', scaleX: fs.w * 0.96, scaleY: 0.014 * S },
                { t: 1.0, profile: 'd_trim', scaleX: fs.w * 0.52, scaleY: 0.008 * S }
            ],
            { tubularSeg: 8, radialSeg: 8, normalHint: [1, 0, 0], binormalHint: [0, 1, 0] }
        );
        const blade = makeMesh(`lobster_fan_${fs.name}`, bladeGeo, fs.mat);
        blade.position.set(0, fs.yOff, 0);
        blade.rotation.y = fs.yaw;
        blade.rotation.x = 0.06 + (rand() - 0.5) * 0.03;
        fanGroup.add(blade);
        bladeGeo.dispose();
    }
    tailRes.tipBone.add(fanGroup);

    // 6. Standard Sockets & Analytical Colliders
    addSocket('head_top', headPivot, [0, 0.088 * S, 0.04 * S], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', jawPivot, [0, -0.02 * S, 0.095 * S], [0, 0, 0], { accepts: ['vfx_breath'] });
    addSocket('rider_seat', bodyPivot, [0, sMid.topY + 0.012 * S, -0.02 * S], [0, 0, 0], { accepts: ['character_rider'] });

    addAutoCollider(carapaceMesh, { name: 'col_lobster_body', type: 'capsule', axis: 'z', parentNode: bodyPivot, layer: 'creature' });
    addAutoCollider(clawRoots.l, { name: 'col_lobster_claw_l', type: 'box', parentNode: clawRoots.l, layer: 'creature' });
    addAutoCollider(clawRoots.r, { name: 'col_lobster_claw_r', type: 'box', parentNode: clawRoots.r, layer: 'creature' });
    addAutoCollider(fanGroup, { name: 'col_lobster_tail', type: 'box', parentNode: tailRes.tipBone, layer: 'creature' });

    const axleSpan = Number(((legSpecsZ[0].z - legSpecsZ[legSpecsZ.length - 1].z)).toFixed(4));

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: ({ alignShiftY }) => ({
            legLength: Number(avgLegLen.toFixed(4)),
            frontLegLength: Number(frontLegLen.toFixed(4)),
            rearLegLength: Number(rearLegLen.toFixed(4)),
            hipHeight: Number((L.bodyY + alignShiftY).toFixed(4)),
            axleSpan,
            stridePhaseCount: 4,
            tailLength: Number(L.tailLen.toFixed(4))
        })
    });
}