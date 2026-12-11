// Asset: skeletal_nightmare_horse | Pack: mounts_riding | OpenPoly3D V1.0 Recipe
// Blueprint: Quadruped skeletal nightmare steed with ribcage armor, flame mane, equine skull, horns & dynamic mount rig.
// Contracts: quadruped_creature rigClass | 1:1 physical space | zeroed rest pose | seat clearance iron law.

export const meta = {
    id: 'skeletal_nightmare_horse',
    name: 'Skeletal Nightmare Horse',
    pack: 'mounts_riding',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.25, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rideable_mount', 'equippable_sockets'],
    sceneTags: ['mount', 'horse', 'nightmare', 'skeletal', 'undead', 'fantasy', 'quadruped'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ashen_inferno', options: ['ashen_inferno', 'spectral_frost', 'cursed_obsidian'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 1.54, min: 1.38, max: 1.72, step: 0.06 },
        hornOrCrestScale: { type: 'number', group: 'proportion', default: 1.0, min: 0.65, max: 1.45, step: 0.1 },
        armorTier: { type: 'number', group: 'structure', default: 2, min: 0, max: 3, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Ashen Inferno Nightmare',
            values: { colorway: 'ashen_inferno', accentColor: '', bodyLength: 1.54, hornOrCrestScale: 1.0, armorTier: 2, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Bare Skeletal Steed',
            values: { colorway: 'ashen_inferno', accentColor: '', bodyLength: 1.38, hornOrCrestScale: 0.75, armorTier: 0, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Dread Warhorse',
            values: { colorway: 'cursed_obsidian', accentColor: '', bodyLength: 1.72, hornOrCrestScale: 1.45, armorTier: 3, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Spectral Frost Phantom',
            values: { colorway: 'spectral_frost', accentColor: '#00E5FF', bodyLength: 1.56, hornOrCrestScale: 1.15, armorTier: 2, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Cursed Wraith Courser',
            values: { colorway: 'spectral_frost', accentColor: '#B84DFF', bodyLength: 1.60, hornOrCrestScale: 1.25, armorTier: 1, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['death_knight_rider', 'cursed_runeblade', 'gothic_crypt_gate', 'soul_lantern_prop'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, rand,
        makeMat, makeMesh, makeGroup, makeBonePivot, makeBoneOffset, mountPivotAtLocal,
        makeRoundedBox, makeTaperedTube, makeCurvedPatch, makeLatheProfile, makeCanvasDecal, mountSurfaceDecal,
        createCreatureTorsoSpec, makeCreatureHeadLoft, evalCreatureHeadPoint, buildCreatureFacialFeatures,
        buildCreatureNeck, buildCreatureTail,
        makeConformedHeadArmor, makeConformedSaddlePad, makeConformedLimbCuff, buildSaddleBedroll,
        makeSkinnedLimb, makeSculptedPawOrHoof,
        registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ashen_inferno', 'spectral_frost', 'cursed_obsidian'], 'ashen_inferno');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 1.38, 1.72, 1.54);
    const hornOrCrestScale = clamp(options.hornOrCrestScale, 0.65, 1.45, 1.0);
    const armorTier = clampInt(options.armorTier, 0, 3, 2);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, hornOrCrestScale, armorTier, nightMode, scale: S });

    const PALETTES = {
        ashen_inferno: {
            core: '#201D24', bone: '#DDD5C4', boneDark: '#9A8F7E',
            leather: '#432B24', cloth: '#6E2228', armor: '#4B505B', trim: '#C68B45', flame: '#FF6A1A'
        },
        spectral_frost: {
            core: '#1A2430', bone: '#D6E4EC', boneDark: '#8299A8',
            leather: '#2C3847', cloth: '#254C68', armor: '#5E7488', trim: '#9AB8CE', flame: '#00E5FF'
        },
        cursed_obsidian: {
            core: '#191722', bone: '#B8B0C2', boneDark: '#6A6178',
            leather: '#322338', cloth: '#54205E', armor: '#3A3D49', trim: '#B98C4A', flame: '#FF3B6B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.ashen_inferno;
    const flameHex = resolveHex(accentColor, pal.flame);

    const L = strictLayout({
        S,
        len: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.28 * S,
        chestRy: 0.32 * S,
        hipY: 0.90 * S,
        frontZ: bodyLength * 0.32 * S,
        rearZ: -bodyLength * 0.32 * S,
        saddleZ: 0.02 * S,
        headLen: 0.49 * S,
        neckH: 0.58 * S,
        neckFwd: 0.38 * S,
        hornScale: hornOrCrestScale,
        armorTier
    });

    const matCoreDark = makeMat('mat_nightmare_core', 'organic_skin', {
        color: pal.core, roughness: 0.88, metalness: 0.02, microKind: 'hide_wrinkle'
    });
    const matBone = makeMat('mat_nightmare_bone', 'primary_surface', {
        color: pal.bone, roughness: 0.62, metalness: 0.03, microKind: 'horn_bone'
    });
    const matBoneDark = makeMat('mat_nightmare_bone_dark', 'stone_mineral', {
        color: pal.boneDark, roughness: 0.74, metalness: 0.04, microKind: 'horn_bone'
    });
    const matLeather = makeMat('mat_nightmare_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather'
    });
    const matCloth = makeMat('mat_nightmare_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matArmor = makeMat('mat_nightmare_armor', 'metal_hardware', {
        color: pal.armor, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90
    });
    const matTrim = makeMat('mat_nightmare_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.92
    });
    const matFlame = makeMat('mat_nightmare_flame', 'emissive_core', {
        color: flameHex, roughness: 0.14, metalness: 0.08,
        emissive: flameHex, emissiveIntensity: nightMode ? 1.45 : 0.45,
        dayEmissive: flameHex, dayEmissiveIntensity: 0.45,
        nightEmissive: flameHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matCoreGlow = makeMat('mat_nightmare_soul', 'emissive_core', {
        color: flameHex, roughness: 0.10, metalness: 0.10,
        emissive: flameHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: flameHex, dayEmissiveIntensity: 0.35,
        nightEmissive: flameHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_nightmare_crest', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.trim;
        ctx2d.lineWidth = w * 0.05;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = flameHex;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.18);
        ctx2d.lineTo(w * 0.68, h * 0.50);
        ctx2d.lineTo(w * 0.5, h * 0.82);
        ctx2d.lineTo(w * 0.32, h * 0.50);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.fillStyle = pal.bone;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.48, w * 0.10, 0, Math.PI * 2);
        ctx2d.fill();
    }, { size: 256, clipCircle: true, roughness: 0.42, metalness: 0.25, nightEmissive: flameHex, nightEmissiveIntensity: 0.65, nightUseAccent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ashen_inferno;
        const f = rHex(applied.accentColor, p.flame);
        if (matByName.mat_nightmare_core) matByName.mat_nightmare_core.color.set(p.core);
        if (matByName.mat_nightmare_bone) matByName.mat_nightmare_bone.color.set(p.bone);
        if (matByName.mat_nightmare_bone_dark) matByName.mat_nightmare_bone_dark.color.set(p.boneDark);
        if (matByName.mat_nightmare_leather) matByName.mat_nightmare_leather.color.set(p.leather);
        if (matByName.mat_nightmare_cloth) matByName.mat_nightmare_cloth.color.set(p.cloth);
        if (matByName.mat_nightmare_armor) matByName.mat_nightmare_armor.color.set(p.armor);
        if (matByName.mat_nightmare_trim) matByName.mat_nightmare_trim.color.set(p.trim);
        if (matByName.mat_nightmare_flame) {
            matByName.mat_nightmare_flame.color.set(f);
            setDayEmissive(matByName.mat_nightmare_flame, f, 0.45);
            setNightEmissive(matByName.mat_nightmare_flame, f, 1.45);
        }
        if (matByName.mat_nightmare_soul) {
            matByName.mat_nightmare_soul.color.set(f);
            setDayEmissive(matByName.mat_nightmare_soul, f, 0.35);
            setNightEmissive(matByName.mat_nightmare_soul, f, 1.55);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-20, 20], y: [-35, 35], z: [-15, 15] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.78, 0.90, 0.055 * S, {
        proportionMode: 'heroic_steed',
        dorsalRidge: 0.08,
        sternalKeel: 0.16,
        bellyFlat: 0.10,
        muscleProfile: { pectoralBulge: 0.14, ribFluting: 0.16, flankTuck: 0.18, haunchFlare: 0.12 }
    });
    const torsoMesh = markNamedPart(makeMesh('nightmare_torso_core', torsoSpec.makeTorsoGeo(), matCoreDark));
    bodyPivot.add(torsoMesh);

    const sFront = torsoSpec.evalAtZ(L.frontZ);
    const sMid = torsoSpec.evalAtZ(L.saddleZ);
    const sRear = torsoSpec.evalAtZ(L.rearZ);

    // Sculpted external skeletal ribcage wrapping the dark spectral core
    const ribZs = [0.54, 0.36, 0.18, 0.00, -0.18, -0.34];
    for (const [idx, zFrac] of ribZs.entries()) {
        const zBase = L.halfL * zFrac;
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const ribPts = [];
            const ribRadii = [];
            const samples = 6;
            for (let k = 0; k <= samples; k++) {
                const u = k / samples;
                const ang = sgn * (0.20 + u * 2.48);
                const zSweep = zBase - u * 0.075 * S;
                const clampedZ = Math.max(-L.halfL * 0.78, Math.min(L.halfL * 0.78, zSweep));
                ribPts.push(torsoSpec.evalSurfaceAt(clampedZ, ang, 0.011 * S));
                const rVal = (0.018 - Math.abs(u - 0.45) * 0.008) * S * (1 - idx * 0.03);
                ribRadii.push(Math.max(0.009 * S, rVal));
            }
            const ribGeo = makeTaperedTube(ribPts, ribRadii, 10, 6, { profile: 'd_trim', aspect: 1.25 });
            bodyPivot.add(makeMesh(`rib_${side}_${idx + 1}`, ribGeo, matBone));
        }
    }

    // Sternum bone plate + localized chest soul ember
    const sternumPts = [
        torsoSpec.evalSurfaceAt(L.halfL * 0.62, Math.PI, 0.012 * S),
        torsoSpec.evalSurfaceAt(L.halfL * 0.30, Math.PI, 0.012 * S),
        torsoSpec.evalSurfaceAt(L.halfL * 0.02, Math.PI, 0.010 * S)
    ];
    bodyPivot.add(makeMesh('nightmare_sternum', makeTaperedTube(sternumPts, [0.036 * S, 0.032 * S, 0.022 * S], 8, 6, { profile: 'd_trim', aspect: 0.75 }), matBone));
    const chestEmberPt = torsoSpec.evalSurfaceAt(L.halfL * 0.74, Math.PI * 0.78, 0.008 * S);
    const chestEmber = makeMesh('nightmare_chest_soul', makeRoundedBox(0.056 * S, 0.072 * S, 0.044 * S, 0.014 * S, 2, 2.3), matCoreGlow);
    chestEmber.position.set(0, chestEmberPt[1] + 0.05 * S, chestEmberPt[2] + 0.02 * S);
    bodyPivot.add(chestEmber);

    // Sculpted scapula & pelvic ilium bone plates
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const scapFrame = torsoSpec.evalSurfaceFrameAt(L.frontZ + 0.04 * S, sgn * 1.18, 0.004 * S);
        const scap = makeMesh(`scapula_plate_${side}`, makeCurvedPatch(0.18 * S, 0.22 * S, 0.022 * S, 2.2, 1.4, { segX: 6, segY: 4, oval: 0.85 }), matBone);
        scap.position.set(...scapFrame.pos);
        scap.rotation.set(0.12, sgn * Math.PI * 0.48, sgn * 0.18);
        bodyPivot.add(scap);

        const pelvFrame = torsoSpec.evalSurfaceFrameAt(L.rearZ - 0.04 * S, sgn * 1.08, 0.004 * S);
        const pelv = makeMesh(`pelvis_plate_${side}`, makeCurvedPatch(0.17 * S, 0.20 * S, 0.022 * S, 2.4, 1.5, { segX: 6, segY: 4, oval: 0.82 }), matBone);
        pelv.position.set(...pelvFrame.pos);
        pelv.rotation.set(-0.14, sgn * Math.PI * 0.52, -sgn * 0.14);
        bodyPivot.add(pelv);
    }

    // Dorsal vertebrae spines (strictly excluded from |z - L.saddleZ| <= 0.15 * S for seat clearance)
    const spineFracs = [0.68, 0.54, 0.40, -0.34, -0.50, -0.66];
    for (const [idx, zFrac] of spineFracs.entries()) {
        const zVal = L.halfL * zFrac;
        if (Math.abs(zVal - L.saddleZ) <= 0.15 * S) continue;
        const topPt = torsoSpec.evalSurfaceAt(zVal, 0, -0.006 * S);
        const crestH = (idx < 3 ? 0.068 : 0.052) * S * L.hornScale;
        const vMesh = makeMesh(`vertebra_spine_${idx + 1}`, makeRoundedBox(0.028 * S, crestH, 0.042 * S, 0.008 * S, 1, 2.2, 0.52), matBoneDark);
        vMesh.position.set(0, topPt[1] + crestH * 0.42, topPt[2]);
        vMesh.rotation.x = -0.36 + (rand() - 0.5) * 0.08;
        bodyPivot.add(vMesh);
    }

    // Neck & Equine Skull Head
    const headSpec = {
        headProfile: 'equine_horse',
        headLen: L.headLen,
        craniumW: 0.20 * S,
        craniumH: 0.22 * S,
        snoutW: 0.105 * S,
        snoutH: 0.112 * S,
        snoutDrop: 0.040 * S,
        browRidge: 0.018 * S,
        orbitIndent: 0.022 * S,
        cheekboneFlare: 0.018 * S
    };
    const neckRes = buildCreatureNeck(torsoSpec, bodyPivot, matBone, {
        scale: S, name: 'nightmare_neck',
        zNeck: L.halfL * 0.80,
        neckH: L.neckH, neckFwd: L.neckFwd,
        rBase: 0.155 * S, rMid: 0.122 * S, rTip: 0.088 * S,
        craniumW: headSpec.craniumW, craniumH: headSpec.craniumH, boneCount: 3
    });

    // Flame mane wisps + dorsal cervical crests along neck (never on tipBone with +Y)
    const maneUs = [0.16, 0.34, 0.52, 0.68, 0.84];
    for (const [idx, u] of maneUs.entries()) {
        const info = neckRes.evalNeckAt(u, 0.004 * S);
        const wispLen = (0.14 + (1 - Math.abs(u - 0.5)) * 0.08) * S * L.hornScale;
        const wispGeo = makeTaperedTube(
            [[0, 0, 0], [0, wispLen * 0.42, -wispLen * 0.46], [(idx % 2 === 0 ? 1 : -1) * 0.016 * S, wispLen * 0.72, -wispLen * 0.96]],
            [0.026 * S, 0.020 * S, 0.004 * S], 8, 5, { profile: 'ribbon', aspect: 1.5, normalHint: [0, 1, 0] }
        );
        const wisp = makeMesh(`mane_flame_${idx + 1}`, wispGeo, matFlame);
        wisp.position.set(...info.localPos);
        info.bone.add(wisp);
    }

    // Ventral cervical throat bone plates via evalNeckSurfaceAt
    for (const [idx, u] of [0.24, 0.48, 0.72].entries()) {
        const vInfo = neckRes.evalNeckSurfaceAt(u, Math.PI, 0.005 * S);
        const plate = makeMesh(`neck_ventral_plate_${idx + 1}`, makeRoundedBox(0.064 * S, 0.056 * S, 0.024 * S, 0.007 * S, 1, 2.3), matBoneDark);
        plate.position.set(...vInfo.localPos);
        plate.rotation.x = vInfo.rotX;
        vInfo.bone.add(plate);
    }

    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckRes.tipBone, [0, 0, 0], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-30, 35], y: [-45, 45], z: [-20, 20] }
    }));
    const headPitch = 0.84;
    const headOffset = makeBoneOffset(headPivot, 'head_pitch_offset', [headPitch, 0, 0], [0, 0, 0], { isPreview: false });
    const headMesh = markNamedPart(makeMesh('nightmare_skull', makeCreatureHeadLoft(headSpec), matBone));
    headOffset.add(headMesh);

    buildCreatureFacialFeatures(
        headSpec, headMesh, headPivot,
        { skin: matBone, primary: matBone, trim: matBoneDark, nostril: matCoreDark, horn: matBoneDark },
        { faceHost: headOffset, archetypeRole: 'equine_horse', irisColor: flameHex, pupilShape: 'horizontal', browFierceness: 0.75, hasArticulatedJaw: false }
    );

    // Counter-pitched alert equine ears + asymmetric nightmare horns
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earPt = evalCreatureHeadPoint(headSpec, 0.14, sgn * 36, -0.008 * S);
        const earGeo = makeLatheProfile(
            [[0, 0], [0.024 * S, 0.012 * S], [0.022 * S, 0.062 * S], [0.011 * S, 0.115 * S], [0, 0.132 * S]],
            8, [0.72, 1.0, 1.15]
        );
        const ear = makeMesh(`nightmare_ear_${side}`, earGeo, matBoneDark);
        ear.position.set(...earPt);
        ear.rotation.set(-headPitch * 0.78, sgn * 0.18, -sgn * 0.22);
        headOffset.add(ear);

        // Swept nightmare horns (left horn slightly shorter/notched for macro asymmetry)
        const hornAnchor = evalCreatureHeadPoint(headSpec, 0.26, sgn * 48, -0.010 * S);
        const asymMul = side === 'l' ? 0.86 : 1.04;
        const hLen = 0.22 * S * L.hornScale * asymMul;
        const hornPts = [
            [0, 0, 0],
            [sgn * 0.055 * S * L.hornScale, 0.055 * S * L.hornScale, -0.04 * S],
            [sgn * 0.095 * S * L.hornScale, 0.115 * S * L.hornScale, -hLen * 0.55],
            [sgn * 0.072 * S * L.hornScale, 0.175 * S * L.hornScale, -hLen * 0.88]
        ];
        const horn = makeMesh(`nightmare_horn_${side}`, makeTaperedTube(hornPts, [0.026 * S, 0.020 * S, 0.013 * S, 0.004 * S], 10, 7), matBoneDark);
        horn.position.set(...hornAnchor);
        horn.rotation.x = -headPitch * 0.52;
        headOffset.add(horn);
    }

    // Forehead soul-rune gem + optional conformed iron chamfron (armorTier >= 2)
    if (L.armorTier >= 2) {
        const chamfron = markNamedPart(makeMesh('nightmare_chamfron', makeConformedHeadArmor(headSpec, {
            tStart: 0.24, tEnd: 0.86, clearance: 0.012 * S, thickness: 0.014 * S, spanAngleDeg: 74, crestHeight: 0.016 * S
        }), matArmor));
        headOffset.add(chamfron);
    }
    const browPt = evalCreatureHeadPoint(headSpec, 0.34, 0, L.armorTier >= 2 ? 0.046 * S : 0.010 * S);
    const browGem = makeMesh('nightmare_brow_gem', makeRoundedBox(0.036 * S, 0.046 * S, 0.026 * S, 0.010 * S, 1, 2.4), matCoreGlow);
    browGem.position.set(...browPt);
    headOffset.add(browGem);

    // 4 Digitigrade Skeletal Legs + Hooves + Fetlock Flame Tufts + Optional Greaves
    const deg = Math.PI / 180;
    let frontLegLen = L.hipY - 0.06 * S;
    let rearLegLen = L.hipY - 0.06 * S;
    for (const [prefix, isFront, zPos] of [['f', true, L.frontZ], ['r', false, L.rearZ]]) {
        const restX = isFront ? 10 : -18;
        const lowerX = isFront ? -14 : 38;
        const ankleX = isFront ? -10 : -20;
        const a1 = restX * deg;
        const a2 = (restX + lowerX) * deg;
        const a3 = (restX + lowerX + ankleX) * deg;
        const cosSum = Math.cos(a1) * 0.42 + Math.cos(a2) * 0.36 + Math.cos(a3) * 0.22;
        const sLeg = isFront ? sFront : sRear;
        const originY = sLeg.cy - sLeg.ry * 0.22;
        const totalDrop = (L.hipY + originY - 0.06 * S) / Math.max(0.6, cosSum);
        if (isFront) frontLegLen = totalDrop;
        else rearLegLen = totalDrop;

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, matBone, {
                digitigrade: true,
                upperLen: totalDrop * 0.42,
                lowerLen: totalDrop * 0.36,
                tarsusLen: totalDrop * 0.22,
                rTop: 0.095 * S,
                rJoint: 0.062 * S,
                rEnd: 0.048 * S,
                chubbyFlare: 0.18,
                profile: 'anatomical_leg',
                isLeg: true,
                origin: [sgn * (sLeg.rx * 0.72), originY, zPos],
                restAngleXDeg: restX,
                lowerBendXDeg: lowerX,
                ankleBendXDeg: ankleX,
                upperBoneName: `leg_${prefix}${side}_pivot`,
                lowerBoneName: `shin_${prefix}${side}_pivot`,
                ankleBoneName: `ankle_${prefix}${side}_pivot`,
                parent: bodyPivot
            });
            registerJoint(leg.upperBone, leg.jointSpecs.upper);
            registerJoint(leg.lowerBone, leg.jointSpecs.lower);
            registerJoint(leg.ankleBone, leg.jointSpecs.ankle);

            const hoof = makeSculptedPawOrHoof(`hoof_${prefix}${side}`, 'equine_hoof', {
                primary: matBoneDark, claw: matArmor, trim: matTrim
            }, { scale: S });
            hoof.position.set(...leg.footLocalPos);
            hoof.rotation.set(...leg.footWorldFlatRot);
            leg.ankleBone.add(hoof);

            // Iconic Nightmare Horse fetlock flame tuft
            const flameTuft = makeMesh(`fetlock_flame_${prefix}${side}`, makeTaperedTube(
                [[0, 0.02 * S, -0.02 * S], [sgn * 0.015 * S, 0.075 * S, -0.068 * S], [sgn * 0.022 * S, 0.14 * S, -0.105 * S]],
                [0.026 * S, 0.018 * S, 0.004 * S], 7, 5, { profile: 'ribbon', aspect: 1.4, normalHint: [0, 1, 0] }
            ), matFlame);
            flameTuft.position.set(leg.footLocalPos[0], leg.footLocalPos[1] + 0.04 * S, leg.footLocalPos[2]);
            flameTuft.rotation.set(...leg.footWorldFlatRot);
            leg.ankleBone.add(flameTuft);

            if (L.armorTier >= 3) {
                const greave = makeMesh(`leg_greave_${prefix}${side}`, makeConformedLimbCuff(leg, {
                    segment: 'lower', yStartFrac: 0.14, yEndFrac: 0.82,
                    clearance: 0.012 * S, flareTop: 0.008 * S, flareBot: 0.006 * S, radialSeg: 10
                }), matArmor);
                leg.lowerAttachFrame.add(greave);
            }
        }
    }

    // Skinned Flame Tail + Bony Vertebrae Base Rings
    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matFlame, {
        scale: S, style: 'terrestrial', name: 'nightmare_tail',
        points: [[0, 0, 0], [0, -0.16 * S, -0.18 * S], [0, -0.44 * S, -0.26 * S], [0, -0.62 * S, -0.34 * S]],
        radii: [0.044 * S, 0.068 * S, 0.046 * S, 0.014 * S],
        boneCount: 3, bonePrefix: 'tail'
    });
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-25, 30], y: [-35, 35] } });
    }
    const tailRing0 = makeMesh('tail_vertebra_0', makeLatheProfile([[0, -0.025 * S], [0.048 * S, -0.02 * S], [0.052 * S, 0.02 * S], [0, 0.025 * S]], 8), matBone);
    tailRing0.rotation.x = Math.PI * 0.42;
    tailRes.bones[0].add(tailRing0);
    const tailRing1 = makeMesh('tail_vertebra_1', makeLatheProfile([[0, -0.02 * S], [0.040 * S, -0.015 * S], [0.042 * S, 0.015 * S], [0, 0.02 * S]], 8), matBoneDark);
    tailRing1.rotation.x = Math.PI * 0.46;
    tailRes.bones[1].add(tailRing1);

    // Saddle, Asymmetric Tack & Armored Barding (armorTier 1..3)
    if (L.armorTier >= 1) {
        const saddlePad = markNamedPart(makeMesh('nightmare_saddle', makeConformedSaddlePad(
            torsoSpec, L.saddleZ - 0.22 * S, L.saddleZ + 0.22 * S, { thickness: 0.022 * S, clearance: 0.010 * S }
        ), matLeather));
        bodyPivot.add(saddlePad);

        // Pommel & cantle arches positioned cleanly outside the rider seat clearance zone
        for (const [tag, zArch, hArch] of [['pommel', L.saddleZ + 0.19 * S, 0.052 * S], ['cantle', L.saddleZ - 0.20 * S, 0.068 * S]]) {
            const archPts = [];
            for (let k = -2; k <= 2; k++) {
                const ang = k * 0.42;
                const pt = torsoSpec.evalSurfaceAt(zArch, ang, 0.028 * S + (1 - Math.abs(k) * 0.32) * hArch);
                archPts.push(pt);
            }
            bodyPivot.add(makeMesh(`saddle_${tag}`, makeTaperedTube(archPts, [0.016 * S, 0.024 * S, 0.028 * S, 0.024 * S, 0.016 * S], 10, 6), matArmor));
        }

        // Hero Asymmetric Accent #1: Rolled cursed shroud bedroll on right flank
        buildSaddleBedroll('nightmare_bedroll_r', torsoSpec, { cloth: matCloth, strap: matLeather, buckle: matTrim }, {
            scale: S, zCenter: L.saddleZ - 0.25 * S, placement: 'flank_longitudinal', side: 'r', parent: bodyPivot
        });

        // Hero Asymmetric Accent #2: Runed leather satchel with canvas crest on left flank
        const bagFrame = torsoSpec.evalSurfaceFrameAt(L.saddleZ - 0.21 * S, 1.15, 0.026 * S);
        const bagGroup = makeGroup('nightmare_satchel_l');
        bagGroup.position.set(...bagFrame.pos);
        bagGroup.rotation.set(0, Math.PI * 0.5, -0.18);
        const bagBody = makeMesh('satchel_body_l', makeRoundedBox(0.18 * S, 0.16 * S, 0.075 * S, 0.016 * S, 2, 2.3), matLeather);
        bagGroup.add(bagBody);
        const bagClasp = makeMesh('satchel_clasp_l', makeRoundedBox(0.036 * S, 0.044 * S, 0.022 * S, 0.006 * S, 1, 2.4), matTrim);
        bagClasp.position.set(0, -0.02 * S, 0.038 * S);
        bagGroup.add(bagClasp);
        mountSurfaceDecal('satchel_crest_decal', bagBody, matCrestDecal, [0.10 * S, 0.10 * S], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: bagGroup
        });
        bodyPivot.add(bagGroup);
    }

    if (L.armorTier >= 2) {
        const peytral = markNamedPart(makeMesh('nightmare_peytral', makeConformedSaddlePad(
            torsoSpec, L.frontZ - 0.02 * S, L.halfL * 0.72, { thickness: 0.018 * S, clearance: 0.018 * S, spanAngleDeg: 135 }
        ), matArmor));
        bodyPivot.add(peytral);
        const crupper = markNamedPart(makeMesh('nightmare_crupper', makeConformedSaddlePad(
            torsoSpec, -L.halfL * 0.72, L.rearZ + 0.04 * S, { thickness: 0.018 * S, clearance: 0.018 * S, spanAngleDeg: 130 }
        ), matArmor));
        bodyPivot.add(crupper);
    }

    if (L.armorTier >= 3) {
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const pFrame = torsoSpec.evalSurfaceFrameAt(L.frontZ + 0.06 * S, sgn * 0.92, 0.024 * S);
            const pauldron = makeMesh(`shoulder_barding_${side}`, makeCurvedPatch(0.20 * S, 0.18 * S, 0.024 * S, 2.0, 1.5, { segX: 6, segY: 4, oval: 0.85 }), matArmor);
            pauldron.position.set(...pFrame.pos);
            pauldron.rotation.set(0.08, sgn * Math.PI * 0.46, sgn * 0.24);
            bodyPivot.add(pauldron);
        }
    }

    // Mandatory Mount Sockets & Dynamic Stirrup Pivots
    const seatPt = torsoSpec.evalSurfaceAt(L.saddleZ, 0, L.armorTier >= 1 ? 0.038 * S : 0.018 * S);
    addSocket('rider_seat', bodyPivot, seatPt, [0, 0, 0], { accepts: ['character_rider'] });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const stPivot = mountPivotAtLocal(`stirrup_${side}_pivot`, bodyPivot, [sgn * (sMid.rx + 0.024 * S), sMid.cy + 0.05 * S, L.saddleZ + 0.05 * S], {
            role: 'stirrup_swing', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-25, 35], z: [-15, 25] }
        });
        const strap = makeMesh(`stirrup_strap_${side}`, makeRoundedBox(0.024 * S, 0.30 * S, 0.036 * S, 0.006 * S, 1, 2.5), matLeather);
        strap.position.set(0, -0.15 * S, 0);
        stPivot.add(strap);
        const iron = makeMesh(`stirrup_iron_${side}`, makeRoundedBox(0.032 * S, 0.085 * S, 0.095 * S, 0.010 * S, 1, 2.6), matTrim);
        iron.position.set(0, -0.32 * S, 0);
        stPivot.add(iron);

        addSocket(`stirrup_${side}`, stPivot, [0, -0.34 * S, 0], [0, 0, 0], { accepts: ['character_foot_ik'] });
        addSocket(`bridle_${side}`, headOffset, [sgn * 0.068 * S, -0.04 * S, L.headLen * 0.72], [0, 0, 0], { accepts: ['reins_anchor'] });
        addSocket(`saddlebag_${side}`, bodyPivot, torsoSpec.evalSurfaceAt(L.saddleZ - 0.22 * S, sgn * 1.18, 0.04 * S), [0, sgn * Math.PI * 0.5, 0], { accepts: ['prop_small', 'pickup'] });
    }

    addSocket('head_top', headOffset, [0, 0.14 * S, 0.06 * S], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', headOffset, [0, -0.06 * S, L.headLen * 0.85], [0, 0, 0], { accepts: ['vfx_breath'] });

    // Analytical Physics Colliders
    addAutoCollider(animGroup, { name: 'col_nightmare_body', type: 'capsule', parentNode: animGroup, layer: 'creature', axis: 'z' });
    addAutoCollider(headMesh, { name: 'col_nightmare_head', type: 'sphere', parentNode: headPivot, layer: 'creature' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {
            legLength: Number(((frontLegLen + rearLegLen) * 0.5).toFixed(4)),
            frontLegLength: Number(frontLegLen.toFixed(4)),
            rearLegLength: Number(rearLegLen.toFixed(4)),
            hipHeight: Number(L.hipY.toFixed(4)),
            axleSpan: Number((L.frontZ - L.rearZ).toFixed(4)),
            saddleStraddleWidth: Number((sMid.rx * 2).toFixed(4)),
            riderPelvisPitchDeg: 0,
            stirrupDropY: Number((0.36 * S).toFixed(4))
        }
    });
}