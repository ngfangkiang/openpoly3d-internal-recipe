// Asset: velociraptor | Pack: dinosaur | OpenPoly3D V1.0 Recipe
// Feathered theropod predator with digitigrade sickle-claw hind legs, raptorial forelimbs, and articulated jaw.

export const meta = {
    id: 'velociraptor',
    name: 'Velociraptor',
    pack: 'dinosaur',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rideable_mount', 'equippable_sockets', 'predator_bite'],
    sceneTags: ['dinosaur', 'velociraptor', 'theropod', 'predator', 'prehistoric', 'feathered'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'jungle_jade', options: ['jungle_jade', 'desert_ochre', 'volcanic_ash'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 1.28, min: 1.08, max: 1.52, step: 0.04 },
        crestScale: { type: 'number', group: 'proportion', default: 1.0, min: 0.6, max: 1.5, step: 0.1 },
        featherTier: { type: 'number', group: 'structure', default: 2, min: 0, max: 3, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Jungle Hunter', values: { colorway: 'jungle_jade', accentColor: '', bodyLength: 1.28, crestScale: 1.0, featherTier: 2, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Juvenile Runner', values: { colorway: 'desert_ochre', accentColor: '', bodyLength: 1.08, crestScale: 0.6, featherTier: 0, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Alpha Pack Leader', values: { colorway: 'volcanic_ash', accentColor: '#FF9E2C', bodyLength: 1.52, crestScale: 1.5, featherTier: 3, nightMode: false, scale: 1.25 } },
        night_or_state: { label: 'Nocturnal Stalker', values: { colorway: 'volcanic_ash', accentColor: '#00E5FF', bodyLength: 1.32, crestScale: 1.1, featherTier: 2, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Dune Featherback', values: { colorway: 'desert_ochre', accentColor: '#C93B4B', bodyLength: 1.36, crestScale: 1.3, featherTier: 1, nightMode: false, scale: 1.10 } }
    },
    relatedAssets: ['tyrannosaurus_rex', 'triceratops_bull', 'prehistoric_fern_cluster', 'dinosaur_nest_eggs'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, rand,
        makeMat, makeMesh, makeGroup, makeBonePivot, makeBoneOffset,
        createCreatureTorsoSpec, makeCreatureHeadLoft, evalCreatureHeadPoint, buildCreatureFacialFeatures,
        buildCreatureNeck, buildCreatureTail, makeConformedSaddlePad, makeConformedLimbCuff,
        makeSkinnedLimb, makeSculptedPawOrHoof, makeFeatherGeo,
        makeCurvedPatch, makeSmoothBlob, makeTaperedTube, makeRoundedBox,
        makeCanvasDecal, mountSurfaceDecal, blendSeamNormals,
        registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['jungle_jade', 'desert_ochre', 'volcanic_ash'], 'jungle_jade');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 1.08, 1.52, 1.28);
    const crestScale = clamp(options.crestScale, 0.6, 1.5, 1.0);
    const featherTier = clampInt(options.featherTier, 0, 3, 2);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, crestScale, featherTier, nightMode, scale: S });

    const PALETTES = {
        jungle_jade: {
            hide: '#3E6B48', belly: '#C9C49B', stripe: '#223B2A',
            featherMain: '#2E543A', featherTip: '#E68A2E',
            claw: '#2B2623', teeth: '#F3ECE0', gum: '#6E3236',
            leather: '#5A3A22', metal: '#D4A24C', eye: '#FFB82E', glow: '#7CFF4F'
        },
        desert_ochre: {
            hide: '#B5773E', belly: '#E8D5B0', stripe: '#5C321C',
            featherMain: '#8C4426', featherTip: '#D94336',
            claw: '#332820', teeth: '#F5EFE4', gum: '#7A383A',
            leather: '#4E311B', metal: '#C89B45', eye: '#FFD038', glow: '#FF9E2C'
        },
        volcanic_ash: {
            hide: '#3B404A', belly: '#8C929C', stripe: '#1E2128',
            featherMain: '#2A2E38', featherTip: '#00C8E6',
            claw: '#1A1C20', teeth: '#EFECE6', gum: '#5C2932',
            leather: '#382A24', metal: '#B8C4D0', eye: '#00E5FF', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.jungle_jade;
    const tipHex = resolveHex(accentColor, pal.featherTip);
    const glowHex = resolveHex(accentColor, pal.glow);
    const eyeHex = resolveHex(accentColor, pal.eye);

    const L = strictLayout({
        S,
        len: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.22 * S,
        chestRy: 0.24 * S,
        hipY: 0.96 * S,
        frontZ: bodyLength * 0.30 * S,
        rearZ: -bodyLength * 0.14 * S,
        saddleZ: 0.04 * S,
        headLen: 0.44 * S,
        neckH: 0.42 * S,
        neckFwd: 0.34 * S,
        tailLen: 1.38 * S,
        crestScale,
        featherTier
    });

    const matHide = makeMat('mat_raptor_hide', 'organic_skin', {
        color: pal.hide, roughness: 0.54, metalness: 0.02, microKind: 'scales', aoMode: 'warm'
    });
    const matBelly = makeMat('mat_raptor_belly', 'organic_skin', {
        color: pal.belly, roughness: 0.58, metalness: 0.02, microKind: 'hide_wrinkle', aoMode: 'warm'
    });
    const matStripe = makeMat('mat_raptor_stripe', 'secondary_trim', {
        color: pal.stripe, roughness: 0.62, metalness: 0.02, microKind: 'scales'
    });
    const matFeather = makeMat('mat_raptor_feather', 'cloth_accent', {
        color: pal.featherMain, roughness: 0.72, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matFeatherTip = makeMat('mat_raptor_feather_tip', 'cloth_accent', {
        color: tipHex, roughness: 0.66, metalness: 0.04, microKind: 'cloth_fold'
    });
    const matClaw = makeMat('mat_raptor_claw', 'secondary_trim', {
        color: pal.claw, roughness: 0.24, metalness: 0.08, microKind: 'horn_bone'
    });
    const matTeeth = makeMat('mat_raptor_teeth', 'secondary_trim', {
        color: pal.teeth, roughness: 0.22, metalness: 0.04, microKind: 'horn_bone'
    });
    const matGum = makeMat('mat_raptor_gum', 'organic_skin', {
        color: pal.gum, roughness: 0.36, metalness: 0.02
    });
    const matLeather = makeMat('mat_raptor_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.74, metalness: 0.04, microKind: 'leather'
    });
    const matMetal = makeMat('mat_raptor_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matGlow = makeMat('mat_raptor_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.15,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.15,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matTribalDecal = makeCanvasDecal('mat_raptor_tag', (ctx, w, h) => {
        ctx.fillStyle = '#3E2718';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 10;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.strokeStyle = '#F3ECE0';
        ctx.lineWidth = 12;
        ctx.lineCap = 'round';
        for (let i = 0; i < 3; i++) {
            const ox = w * (0.28 + i * 0.22);
            ctx.beginPath();
            ctx.moveTo(ox - 16, h * 0.22);
            ctx.quadraticCurveTo(ox + 10, h * 0.50, ox - 8, h * 0.78);
            ctx.stroke();
        }
    }, { size: 256, roughness: 0.65, metalness: 0.05 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.jungle_jade;
        const tHex = rHex(applied.accentColor, p.featherTip);
        const gHex = rHex(applied.accentColor, p.glow);
        if (matByName.mat_raptor_hide) matByName.mat_raptor_hide.color.set(p.hide);
        if (matByName.mat_raptor_belly) matByName.mat_raptor_belly.color.set(p.belly);
        if (matByName.mat_raptor_stripe) matByName.mat_raptor_stripe.color.set(p.stripe);
        if (matByName.mat_raptor_feather) matByName.mat_raptor_feather.color.set(p.featherMain);
        if (matByName.mat_raptor_feather_tip) matByName.mat_raptor_feather_tip.color.set(tHex);
        if (matByName.mat_raptor_claw) matByName.mat_raptor_claw.color.set(p.claw);
        if (matByName.mat_raptor_leather) matByName.mat_raptor_leather.color.set(p.leather);
        if (matByName.mat_raptor_metal) matByName.mat_raptor_metal.color.set(p.metal);
        if (matByName.mat_raptor_glow) {
            matByName.mat_raptor_glow.color.set(gHex);
            setDayEmissive(matByName.mat_raptor_glow, gHex, 0.15);
            setNightEmissive(matByName.mat_raptor_glow, gHex, 1.45);
        }
    });

    // 1. Primary Trunk & Muscular Torso
    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-25, 25], y: [-40, 40], z: [-18, 18] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.78, 0.96, 0.05 * S, {
        dorsalRidge: 0.08, sternalKeel: 0.14, bellyFlat: 0.08,
        muscleProfile: { pectoralBulge: 0.12, ribFluting: 0.06, flankTuck: 0.14, haunchFlare: 0.18 }
    });
    const torsoMesh = markNamedPart(makeMesh('raptor_torso', torsoSpec.makeTorsoGeo({ tubularSeg: 18, radialSeg: 14 }), matHide));
    bodyPivot.add(torsoMesh);

    // Ventral countershaded belly scutes (strictly inside [-0.68, +0.68] * halfL)
    const bellyZFracs = [-0.60, -0.32, -0.02, 0.28, 0.56];
    for (const [idx, zf] of bellyZFracs.entries()) {
        const z = zf * L.halfL;
        const s = torsoSpec.evalAtZ(z);
        const wPatch = s.rx * 1.18;
        const hPatch = L.len * 0.15;
        const scuteGeo = makeCurvedPatch(wPatch, hPatch, 0.012 * S, 1.45 / Math.max(0.12, s.rx), 0.18, { segX: 6, segY: 3, oval: 0.45 });
        const scute = makeMesh(`raptor_belly_scute_${idx + 1}`, scuteGeo, matBelly);
        scute.position.set(0, s.botY + 0.004 * S, z);
        scute.rotation.x = Math.PI * 0.5;
        bodyPivot.add(scute);
        scuteGeo.dispose();
    }

    // Conformed dorsal/flank tiger stripes
    const stripeZFracs = [-0.52, -0.22, 0.10, 0.40];
    for (const [idx, zf] of stripeZFracs.entries()) {
        const z = zf * L.halfL;
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const frame = torsoSpec.evalSurfaceFrameAt(z, sgn * 0.72, 0.004 * S);
            const bandGeo = makeCurvedPatch(0.055 * S, 0.18 * S, 0.008 * S, 0.45, 2.2, { segX: 5, segY: 3, oval: 0.65 });
            const band = makeMesh(`raptor_stripe_${idx + 1}_${side}`, bandGeo, matStripe);
            band.position.set(...frame.pos);
            band.rotation.set(0, sgn * Math.PI * 0.5, -sgn * 0.42);
            bodyPivot.add(band);
            bandGeo.dispose();
        }
    }

    // Static muscular haunch masses on bodyPivot blended cleanly to torso
    const sRearHip = torsoSpec.evalAtZ(L.rearZ);
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const haunchGeo = makeSmoothBlob(0.145 * S, { wSeg: 10, hSeg: 8, amp: 0.05, freq: 2.2, scaleX: 0.76, scaleY: 1.24, scaleZ: 1.32, seed: sgn > 0 ? 11 : 23 });
        const haunch = makeMesh(`raptor_haunch_${side}`, haunchGeo, matHide);
        haunch.position.set(sgn * (sRearHip.rx * 0.66), sRearHip.cy - 0.03 * S, L.rearZ - 0.02 * S);
        bodyPivot.add(haunch);
        haunch.updateMatrixWorld(true);
        torsoMesh.updateMatrixWorld(true);
        blendSeamNormals(haunch, haunch.matrixWorld, torsoMesh, torsoMesh.matrixWorld, 0.09 * S);
        haunchGeo.dispose();
    }

    // Dorsal ridge osteoderms / back plumes (strictly clear of rider_seat |z - saddleZ| <= 0.14 * S)
    const ridgeZList = [-0.62 * L.halfL, -0.44 * L.halfL, 0.44 * L.halfL, 0.64 * L.halfL];
    for (const [idx, z] of ridgeZList.entries()) {
        const pt = torsoSpec.evalSurfaceAt(z, 0, -0.010 * S);
        if (featherTier >= 2) {
            const pGeo = makeFeatherGeo(0.14 * S * L.crestScale, 0.048 * S, 0.012 * S, { segL: 4, ringPts: 6, droop: 0.14, style: 'avian_organic' });
            const plume = makeMesh(`raptor_dorsal_plume_${idx + 1}`, pGeo, idx % 2 === 0 ? matFeather : matFeatherTip);
            plume.position.set(...pt);
            plume.rotation.set(-0.55, Math.PI, (rand() - 0.5) * 0.08);
            bodyPivot.add(plume);
            pGeo.dispose();
        } else {
            const spineGeo = makeRoundedBox(0.026 * S, 0.044 * S, 0.068 * S, 0.008 * S, 1, 2.3, 0.55);
            const spine = makeMesh(`raptor_dorsal_ridge_${idx + 1}`, spineGeo, matStripe);
            spine.position.set(pt[0], pt[1] + 0.016 * S, pt[2]);
            spine.rotation.x = -0.25;
            bodyPivot.add(spine);
            spineGeo.dispose();
        }
    }

    // 2. S-Curved Muscular Neck & Ventral Throat Scutes
    const headSpec = {
        headProfile: 'theropod',
        headLen: L.headLen,
        craniumW: 0.185 * S,
        craniumH: 0.195 * S,
        snoutW: 0.098 * S,
        snoutH: 0.108 * S,
        snoutDrop: 0.024 * S,
        browRidge: 0.022 * S,
        orbitIndent: 0.018 * S,
        cheekboneFlare: 0.016 * S
    };

    const neckRes = buildCreatureNeck(torsoSpec, bodyPivot, matHide, {
        scale: S, name: 'raptor_neck', zNeck: L.halfL * 0.82,
        neckH: L.neckH, neckFwd: L.neckFwd,
        rBase: 0.132 * S, rMid: 0.102 * S, rTip: 0.078 * S,
        craniumW: headSpec.craniumW, craniumH: headSpec.craniumH, boneCount: 3
    });

    for (const [idx, u] of [0.28, 0.52, 0.74].entries()) {
        const tInfo = neckRes.evalNeckSurfaceAt(u, Math.PI, -0.004 * S);
        const throatGeo = makeCurvedPatch(tInfo.radius * 1.15, 0.078 * S, 0.010 * S, 2.0, 0.25, { segX: 5, segY: 3, oval: 0.5 });
        const throatPlate = makeMesh(`raptor_throat_scute_${idx + 1}`, throatGeo, matBelly);
        throatPlate.position.set(...tInfo.localPos);
        throatPlate.rotation.set(tInfo.rotX + Math.PI * 0.5, 0, 0);
        tInfo.bone.add(throatPlate);
        throatGeo.dispose();

        if (featherTier >= 1) {
            const dInfo = neckRes.evalNeckAt(u, -0.008 * S);
            const npGeo = makeFeatherGeo(0.13 * S * L.crestScale, 0.044 * S, 0.011 * S, { segL: 4, ringPts: 6, droop: 0.18, style: 'avian_organic' });
            const nPlume = makeMesh(`raptor_neck_plume_${idx + 1}`, npGeo, idx === 2 ? matFeatherTip : matFeather);
            nPlume.position.set(...dInfo.localPos);
            nPlume.rotation.set(-0.62, Math.PI, 0);
            dInfo.bone.add(nPlume);
            npGeo.dispose();
        }
    }

    // 3. Theropod Head, Articulated Jaw, Crest & Asymmetric Brow Scar
    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckRes.tipBone, [0, 0, 0], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-35, 35], y: [-55, 55], z: [-25, 25] }
    }));
    const headOffset = makeBoneOffset(headPivot, 'head_pitch_offset', [0.14, 0, 0], [0, 0, 0], { isPreview: false });
    const headMesh = markNamedPart(makeMesh('raptor_head', makeCreatureHeadLoft(headSpec), matHide));
    headOffset.add(headMesh);

    const faceRes = buildCreatureFacialFeatures(headSpec, headMesh, headPivot, {
        skin: matHide, primary: matHide, trim: matStripe, horn: matClaw,
        nostril: matClaw, gum: matGum, teeth: matTeeth, tongue: matGum
    }, {
        faceHost: headOffset, archetypeRole: 'theropod',
        irisColor: eyeHex, pupilShape: 'slit',
        hasArticulatedJaw: true, jawOpenRatio: 0.18, fangPairs: 5, attachCorrectives: true
    });

    // Subtle localized bioluminescent orbital nodes (<= 10% accent rule)
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const browPt = evalCreatureHeadPoint(headSpec, 0.34, sgn * 36, 0.002 * S);
        const nodeGeo = makeSmoothBlob(0.013 * S, { wSeg: 8, hSeg: 6, scaleX: 0.7, scaleY: 0.7, scaleZ: 1.5 });
        const orbNode = makeMesh(`raptor_brow_glow_${side}`, nodeGeo, matGlow);
        orbNode.position.set(...browPt);
        headOffset.add(orbNode);
        nodeGeo.dispose();
    }

    // Hero Asymmetry #1: Battle scar across left snout/brow
    for (const [i, uVal] of [0.46, 0.56].entries()) {
        const scarPt = evalCreatureHeadPoint(headSpec, uVal, 44, 0.003 * S);
        const scarGeo = makeRoundedBox(0.008 * S, 0.042 * S, 0.010 * S, 0.003 * S, 1, 2.2);
        const scar = makeMesh(`raptor_battle_scar_${i + 1}`, scarGeo, matGum);
        scar.position.set(...scarPt);
        scar.rotation.set(0.32, 0.28, -0.45);
        headOffset.add(scar);
        scarGeo.dispose();
    }

    // Swept feathered head crest (featherTier >= 1)
    if (featherTier >= 1) {
        const crestCount = featherTier >= 2 ? 5 : 3;
        for (let i = 0; i < crestCount; i++) {
            const frac = crestCount === 1 ? 0.5 : i / (crestCount - 1);
            const u = 0.08 + frac * 0.26;
            const pt = evalCreatureHeadPoint(headSpec, u, 0, -0.010 * S);
            const fLen = (0.16 + (1 - frac) * 0.10) * S * L.crestScale;
            const cGeo = makeFeatherGeo(fLen, 0.042 * S, 0.011 * S, { segL: 5, ringPts: 6, droop: 0.22, style: 'plume_phoenix' });
            const cMesh = makeMesh(`raptor_crest_plume_${i + 1}`, cGeo, i === 0 || i === crestCount - 1 ? matFeatherTip : matFeather);
            cMesh.position.set(pt[0], pt[1], pt[2]);
            cMesh.rotation.set(-0.36 - frac * 0.22, Math.PI, 0);
            headOffset.add(cMesh);
            cGeo.dispose();
        }
    }

    // 4. Powerful Digitigrade Hind Legs + Iconic Raised Sickle Claw
    const deg = Math.PI / 180;
    const rearRestX = -20;
    const rearLowerX = 42;
    const rearAnkleX = -22;
    const a1 = rearRestX * deg;
    const a2 = (rearRestX + rearLowerX) * deg;
    const a3 = (rearRestX + rearLowerX + rearAnkleX) * deg;
    const cosSumRear = Math.cos(a1) * 0.40 + Math.cos(a2) * 0.36 + Math.cos(a3) * 0.24;
    const rearOriginY = sRearHip.cy - sRearHip.ry * 0.18;
    const rearTotalDrop = (L.hipY + rearOriginY - 0.065 * S) / Math.max(0.6, cosSumRear);
    const rearLegs = {};

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_r${side}`, matHide, {
            digitigrade: true,
            upperLen: rearTotalDrop * 0.40,
            lowerLen: rearTotalDrop * 0.36,
            tarsusLen: rearTotalDrop * 0.24,
            rTop: 0.125 * S, rJoint: 0.068 * S, rEnd: 0.046 * S,
            chubbyFlare: 0.22, profile: 'anatomical_leg', isLeg: true,
            origin: [sgn * (sRearHip.rx * 0.80), rearOriginY, L.rearZ],
            restAngleXDeg: rearRestX, lowerBendXDeg: rearLowerX, ankleBendXDeg: rearAnkleX,
            upperBoneName: `leg_r${side}_pivot`,
            lowerBoneName: `shin_r${side}_pivot`,
            ankleBoneName: `ankle_r${side}_pivot`,
            parent: bodyPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);
        registerJoint(leg.ankleBone, leg.jointSpecs.ankle);
        rearLegs[side] = leg;

        const foot = makeSculptedPawOrHoof(`foot_r${side}`, 'dino_three_toe', {
            primary: matHide, claw: matClaw, pad: matStripe
        }, { scale: S * 1.15 });
        foot.position.set(...leg.footLocalPos);
        foot.rotation.set(...leg.footWorldFlatRot);
        leg.ankleBone.add(foot);

        // Iconic raised inner Velociraptor sickle claw
        const sicklePts = [
            [-sgn * 0.036 * S, 0.042 * S, 0.012 * S],
            [-sgn * 0.046 * S, 0.088 * S, 0.068 * S],
            [-sgn * 0.048 * S, 0.072 * S, 0.128 * S],
            [-sgn * 0.046 * S, 0.022 * S, 0.142 * S]
        ];
        const sickleGeo = makeTaperedTube(sicklePts, [0.017 * S, 0.015 * S, 0.009 * S, 0.002 * S], 10, 8, { profile: 'd_trim' });
        const sickle = markNamedPart(makeMesh(`raptor_sickle_claw_${side}`, sickleGeo, matClaw));
        foot.add(sickle);
        sickleGeo.dispose();
    }

    // 5. Agile Raptorial Forelimbs + Curved Claws + Wing Plumes (featherTier >= 2)
    const sFront = torsoSpec.evalAtZ(L.frontZ);
    const frontOriginY = sFront.cy - sFront.ry * 0.28;
    const armUpperLen = 0.21 * S;
    const armLowerLen = 0.23 * S;

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`leg_f${side}`, matHide, {
            digitigrade: false,
            upperLen: armUpperLen,
            lowerLen: armLowerLen,
            rTop: 0.056 * S, rJoint: 0.038 * S, rEnd: 0.026 * S,
            chubbyFlare: 0.12, profile: 'round', isLeg: false,
            origin: [sgn * (sFront.rx * 0.88), frontOriginY, L.frontZ],
            restAngleXDeg: 28, restAngleZDeg: sgn * 10, lowerBendXDeg: -72,
            upperBoneName: `leg_f${side}_pivot`,
            lowerBoneName: `shin_f${side}_pivot`,
            parent: bodyPivot
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        // Mount raptorial hand & 3 claws on arm.lowerBone at arm.endLocalPos + arm.endRestRot
        const handGrp = makeGroup(`raptor_hand_${side}`);
        handGrp.position.set(...arm.endLocalPos);
        handGrp.rotation.set(...arm.endRestRot);
        arm.lowerBone.add(handGrp);

        const palmGeo = makeRoundedBox(0.044 * S, 0.052 * S, 0.036 * S, 0.012 * S, 1, 2.3);
        const palm = makeMesh(`raptor_palm_${side}`, palmGeo, matHide);
        palm.position.set(0, -0.020 * S, 0);
        handGrp.add(palm);
        palmGeo.dispose();

        for (const [ci, ox] of [-0.016 * S, 0, 0.016 * S].entries()) {
            const cLen = (ci === 1 ? 0.092 : 0.076) * S;
            const clawPts = [
                [ox, -0.032 * S, 0.004 * S],
                [ox, -0.032 * S - cLen * 0.55, 0.022 * S],
                [ox, -0.032 * S - cLen, 0.006 * S]
            ];
            const cGeo = makeTaperedTube(clawPts, [0.0085 * S, 0.006 * S, 0.0018 * S], 6, 6);
            const cMesh = makeMesh(`raptor_arm_claw_${side}_${ci + 1}`, cGeo, matClaw);
            handGrp.add(cMesh);
            cGeo.dispose();
        }

        // Forearm wing-feathers (featherTier >= 2)
        if (featherTier >= 2) {
            for (let fi = 0; fi < 4; fi++) {
                const frac = fi / 3;
                const fGeo = makeFeatherGeo((0.15 + frac * 0.08) * S * L.crestScale, 0.040 * S, 0.009 * S, {
                    segL: 4, ringPts: 6, droop: 0.14, side, style: 'avian_organic'
                });
                const fMesh = makeMesh(`raptor_arm_feather_${side}_${fi + 1}`, fGeo, fi >= 2 ? matFeatherTip : matFeather);
                fMesh.position.set(sgn * 0.012 * S, -0.04 * S - frac * (armLowerLen * 0.72), -0.010 * S);
                fMesh.rotation.set(0.35 + frac * 0.12, Math.PI + sgn * 0.16, 0);
                arm.lowerAttachFrame.add(fMesh);
                fGeo.dispose();
            }
        }
    }

    // 6. Long Counterbalance Tail + Feathered Tail Fan
    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matHide, {
        scale: S, style: 'terrestrial', name: 'raptor_tail',
        zAttach: -L.halfL * 0.80,
        points: [
            [0, 0, 0],
            [0, 0.03 * S, -L.tailLen * 0.32],
            [0, 0.06 * S, -L.tailLen * 0.66],
            [0, 0.04 * S, -L.tailLen]
        ],
        radii: [0.112 * S, 0.072 * S, 0.042 * S, 0.020 * S],
        boneCount: 3, bonePrefix: 'tail', tubularSeg: 14, radialSeg: 10
    });
    for (const b of tailRes.bones) {
        registerJoint(b, {
            role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ',
            axes: ['x', 'y'], limitsDeg: { x: [-20, 22], y: [-38, 38] }
        });
    }

    if (featherTier >= 1) {
        const fanCount = featherTier >= 2 ? 7 : 5;
        const halfN = (fanCount - 1) * 0.5;
        for (let i = 0; i < fanCount; i++) {
            const offsetIdx = i - halfN;
            const yaw = offsetIdx * 0.24;
            const fLen = (0.34 - Math.abs(offsetIdx) * 0.035) * S * L.crestScale;
            const fanGeo = makeFeatherGeo(fLen, 0.068 * S, 0.011 * S, {
                segL: 5, ringPts: 6, droop: 0.08, side: offsetIdx >= 0 ? 'l' : 'r', style: 'plume_phoenix'
            });
            const isTip = Math.abs(offsetIdx) >= halfN - 0.5;
            const fanMesh = makeMesh(`raptor_tail_fan_${i + 1}`, fanGeo, isTip ? matFeatherTip : matFeather);
            fanMesh.position.set(0, (i % 2 === 0 ? 0.005 : -0.005) * S, 0.04 * S);
            fanMesh.rotation.set(0.04, Math.PI + yaw, 0);
            tailRes.tipBone.add(fanMesh);
            fanGeo.dispose();
        }
    }

    // 7. Alpha Pack Leader Expedition Harness & Hero Asymmetry #2 (featherTier >= 3)
    if (featherTier >= 3) {
        const harnessGeo = makeConformedSaddlePad(torsoSpec, L.saddleZ - 0.16 * S, L.saddleZ + 0.16 * S, {
            thickness: 0.018 * S, clearance: 0.008 * S, spanAngleDeg: 108
        });
        const harness = markNamedPart(makeMesh('raptor_alpha_harness', harnessGeo, matLeather));
        bodyPivot.add(harness);
        harnessGeo.dispose();

        // Asymmetric leather trophy satchel + brass tag on right flank
        const flankFrame = torsoSpec.evalSurfaceFrameAt(L.saddleZ - 0.04 * S, -Math.PI * 0.48, 0.022 * S);
        const pouchGeo = makeRoundedBox(0.056 * S, 0.12 * S, 0.14 * S, 0.014 * S, 1, 2.4);
        const pouch = makeMesh('raptor_trophy_pouch_r', pouchGeo, matLeather);
        pouch.position.set(...flankFrame.pos);
        pouch.rotation.set(0, 0, -0.18);
        bodyPivot.add(pouch);
        pouchGeo.dispose();
        mountSurfaceDecal('raptor_pouch_emblem', pouch, matTribalDecal, [0.09 * S, 0.08 * S], {
            face: '-x', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: bodyPivot
        });

        const buckleGeo = makeRoundedBox(0.016 * S, 0.036 * S, 0.044 * S, 0.005 * S, 1, 2.5);
        const buckle = makeMesh('raptor_harness_buckle_r', buckleGeo, matMetal);
        buckle.position.set(flankFrame.pos[0] - 0.022 * S, flankFrame.pos[1] + 0.03 * S, flankFrame.pos[2]);
        bodyPivot.add(buckle);
        buckleGeo.dispose();

        // Asymmetric ankle tracker/band on left hind shin
        const cuffGeo = makeConformedLimbCuff(rearLegs.l, {
            segment: 'lower', yStartFrac: 0.62, yEndFrac: 0.86, clearance: 0.012 * S, flareTop: 0.006 * S, flareBot: 0.006 * S
        });
        const cuff = makeMesh('raptor_ankle_band_l', cuffGeo, matLeather);
        rearLegs.l.lowerAttachFrame.add(cuff);
        cuffGeo.dispose();

        const gemGeo = makeSmoothBlob(0.016 * S, { wSeg: 8, hSeg: 6 });
        const cuffGem = makeMesh('raptor_ankle_charm_l', gemGeo, matGlow);
        cuffGem.position.set(0.068 * S, -rearTotalDrop * 0.27, 0);
        rearLegs.l.lowerAttachFrame.add(cuffGem);
        gemGeo.dispose();
    }

    // 8. Sockets, Analytical Colliders & Finalize
    const sMid = torsoSpec.evalAtZ(L.saddleZ);
    const seatPt = torsoSpec.evalSurfaceAt(L.saddleZ, 0, 0.028 * S);
    addSocket('rider_seat', bodyPivot, seatPt, [0, 0, 0], { accepts: ['character_rider'] });
    addSocket('head_top', headOffset, [0, 0.12 * S, 0.04 * S], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', (faceRes && faceRes.jawHost) || headOffset, [0, -0.02 * S, L.headLen * 0.72], [0, 0, 0], { accepts: ['vfx_breath'] });

    addAutoCollider(torsoMesh, { name: 'col_raptor_torso', type: 'capsule', parentNode: bodyPivot, layer: 'creature', axis: 'z' });
    addAutoCollider(headMesh, { name: 'col_raptor_head', type: 'capsule', parentNode: headOffset, layer: 'creature', axis: 'z' });
    addAutoCollider(animGroup, { name: 'col_raptor_bounds', type: 'box', parentNode: animGroup, layer: 'creature' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {
            legLength: Number((L.hipY - 0.065 * S).toFixed(4)),
            frontLegLength: Number((armUpperLen + armLowerLen).toFixed(4)),
            rearLegLength: Number((L.hipY - 0.065 * S).toFixed(4)),
            hipHeight: Number(L.hipY.toFixed(4)),
            axleSpan: Number((L.frontZ - L.rearZ).toFixed(4)),
            hockHeight: Number((rearTotalDrop * 0.24 + 0.065 * S).toFixed(4)),
            saddleStraddleWidth: Number((sMid.rx * 2).toFixed(4)),
            tailLength: Number(L.tailLen.toFixed(4))
        }
    });
}