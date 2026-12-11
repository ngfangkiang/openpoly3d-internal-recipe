// Asset: griffin | Pack: mounts_riding | OpenPoly3D V1.0 Recipe
// Royal Sky Griffin — Avian-Leonine Winged Quadruped Mount (hybrid_skinned, 5-tier PBR, 4-tier barding)
export const meta = {
    id: 'griffin',
    name: 'Royal Sky Griffin',
    pack: 'mounts_riding',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rideable_mount', 'equippable_sockets', 'winged_flight'],
    sceneTags: ['mount', 'griffin', 'gryphon', 'fantasy', 'quadruped', 'winged'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'golden_eagle', options: ['golden_eagle', 'snow_gyrfalcon', 'obsidian_storm'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wingFold: { type: 'number', group: 'state', default: 0.22, min: 0.0, max: 0.85, step: 0.05 },
        bodyLength: { type: 'number', group: 'proportion', default: 1.52, min: 1.36, max: 1.68, step: 0.06 },
        armorTier: { type: 'number', group: 'structure', default: 2, min: 0, max: 3, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Royal Golden Griffin', values: { colorway: 'golden_eagle', accentColor: '', wingFold: 0.22, bodyLength: 1.52, armorTier: 2, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Wild Fledgling', values: { colorway: 'golden_eagle', accentColor: '', wingFold: 0.78, bodyLength: 1.36, armorTier: 0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Gyrfalcon War-Barded', values: { colorway: 'snow_gyrfalcon', accentColor: '', wingFold: 0.12, bodyLength: 1.68, armorTier: 3, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Storm Sovereign', values: { colorway: 'obsidian_storm', accentColor: '#00E5FF', wingFold: 0.28, bodyLength: 1.54, armorTier: 2, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Scout Courier', values: { colorway: 'snow_gyrfalcon', accentColor: '#FF9E2C', wingFold: 0.65, bodyLength: 1.46, armorTier: 1, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['sky_knight_rider', 'gryphon_perch_tower', 'feather_crest_lance', 'royal_saddlebag_pack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset, mountPivotAtLocal,
        createCreatureTorsoSpec, makeCreatureHeadLoft, evalCreatureHeadPoint, buildCreatureFacialFeatures,
        buildCreatureNeck, buildCreatureTail,
        makeBackMountWingChain, buildAvianWingPlumage, makeFeatherGeo,
        makeConformedHeadArmor, makeConformedSaddlePad, makeConformedLimbCuff,
        buildSaddleBedroll, makeSkinnedLimb, makeSculptedPawOrHoof,
        makeRoundedBox, makeCurvedPatch, makeLatheProfile, makeTaperedTube, makeSmoothBlob,
        makeCanvasDecal, mountSurfaceDecal, blendSeamNormals,
        registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['golden_eagle', 'snow_gyrfalcon', 'obsidian_storm'], 'golden_eagle');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wingFold = clamp(options.wingFold, 0.0, 0.85, 0.22);
    const bodyLength = clamp(options.bodyLength, 1.36, 1.68, 1.52);
    const armorTier = clampInt(options.armorTier, 0, 3, 2);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, wingFold, bodyLength, armorTier, nightMode, scale: S });

    const PALETTES = {
        golden_eagle: {
            coat: '#B87D3B', belly: '#E6CFA6', plume: '#EFE4CE', wingDark: '#5B3D24', wingTip: '#3B2618',
            beak: '#D99B2B', claw: '#2F2520', leather: '#5A3A22', cloth: '#9E2B38',
            armor: '#D4A24C', gem: '#2F81F7', iris: '#F2B632'
        },
        snow_gyrfalcon: {
            coat: '#D4DCE6', belly: '#F2F5F9', plume: '#F5F8FC', wingDark: '#5A6B82', wingTip: '#374354',
            beak: '#6E7785', claw: '#2C313A', leather: '#4B3224', cloth: '#2B5B9E',
            armor: '#E3BC5A', gem: '#FF9E2C', iris: '#35A7FF'
        },
        obsidian_storm: {
            coat: '#2F343E', belly: '#4C5361', plume: '#464E5E', wingDark: '#20242E', wingTip: '#14171F',
            beak: '#C8B692', claw: '#1B1E24', leather: '#3A2822', cloth: '#4C2E70',
            armor: '#8E9AA8', gem: '#00E5FF', iris: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.golden_eagle;
    const gemHex = resolveHex(accentColor, pal.gem);

    const L = strictLayout({
        S,
        len: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.31 * S,
        chestRy: 0.35 * S,
        hipY: 0.86 * S,
        frontZ: bodyLength * 0.31 * S,
        rearZ: -bodyLength * 0.31 * S,
        wingShoulderZ: bodyLength * 0.29 * S,
        saddleZ: -0.02 * S,
        headLen: 0.44 * S,
        neckH: 0.48 * S,
        neckFwd: 0.32 * S,
        wingHumerus: 0.50 * S,
        wingRadius: 0.62 * S,
        wingManus: 0.52 * S
    });

    const matCoat = makeMat('mat_griffin_coat', 'organic_skin', { color: pal.coat, roughness: 0.64, metalness: 0.02, microKind: 'hide_wrinkle' });
    const matBelly = makeMat('mat_griffin_belly', 'organic_skin', { color: pal.belly, roughness: 0.68, metalness: 0.02 });
    const matPlume = makeMat('mat_griffin_plume', 'primary_surface', { color: pal.plume, roughness: 0.56, metalness: 0.02, microKind: 'cloth_fold' });
    const matWingDark = makeMat('mat_griffin_wing_dark', 'secondary_trim', { color: pal.wingDark, roughness: 0.58, metalness: 0.03, microKind: 'cloth_fold' });
    const matWingTip = makeMat('mat_griffin_wing_tip', 'secondary_trim', { color: pal.wingTip, roughness: 0.54, metalness: 0.04 });
    const matBeak = makeMat('mat_griffin_beak', 'secondary_trim', { color: pal.beak, roughness: 0.36, metalness: 0.06, microKind: 'horn_bone' });
    const matClaw = makeMat('mat_griffin_claw', 'secondary_trim', { color: pal.claw, roughness: 0.32, metalness: 0.08, microKind: 'horn_bone' });
    const matLeather = makeMat('mat_griffin_leather', 'secondary_trim', { color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matCloth = makeMat('mat_griffin_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold' });
    const matArmor = makeMat('mat_griffin_armor', 'metal_hardware', { color: pal.armor, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
    const matGem = makeMat('mat_griffin_gem', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.12,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.22,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_griffin_crest_decal', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.44;
        ctx.fillStyle = pal.cloth;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.armor;
        ctx.lineWidth = w * 0.055;
        ctx.stroke();
        ctx.fillStyle = pal.armor;
        for (let i = 0; i < 8; i++) {
            const a = (i * Math.PI) / 4;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * r * 0.34, cy + Math.sin(a) * r * 0.34);
            ctx.lineTo(cx + Math.cos(a - 0.18) * r * 0.62, cy + Math.sin(a - 0.18) * r * 0.62);
            ctx.lineTo(cx + Math.cos(a) * r * 0.82, cy + Math.sin(a) * r * 0.82);
            ctx.lineTo(cx + Math.cos(a + 0.18) * r * 0.62, cy + Math.sin(a + 0.18) * r * 0.62);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = gemHex;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.24, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.34, metalness: 0.25 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.golden_eagle;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_griffin_coat) matByName.mat_griffin_coat.color.set(p.coat);
        if (matByName.mat_griffin_belly) matByName.mat_griffin_belly.color.set(p.belly);
        if (matByName.mat_griffin_plume) matByName.mat_griffin_plume.color.set(p.plume);
        if (matByName.mat_griffin_wing_dark) matByName.mat_griffin_wing_dark.color.set(p.wingDark);
        if (matByName.mat_griffin_wing_tip) matByName.mat_griffin_wing_tip.color.set(p.wingTip);
        if (matByName.mat_griffin_beak) matByName.mat_griffin_beak.color.set(p.beak);
        if (matByName.mat_griffin_leather) matByName.mat_griffin_leather.color.set(p.leather);
        if (matByName.mat_griffin_cloth) matByName.mat_griffin_cloth.color.set(p.cloth);
        if (matByName.mat_griffin_armor) matByName.mat_griffin_armor.color.set(p.armor);
        if (matByName.mat_griffin_gem) {
            matByName.mat_griffin_gem.color.set(g);
            setDayEmissive(matByName.mat_griffin_gem, g, 0.22);
            setNightEmissive(matByName.mat_griffin_gem, g, 1.45);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-22, 22], y: [-35, 35], z: [-18, 18] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.80, 0.92, 0.045 * S, {
        dorsalRidge: 0.03,
        sternalKeel: 0.14,
        bellyFlat: 0.06,
        muscleProfile: { pectoralBulge: 0.14, flankTuck: 0.12, haunchFlare: 0.12 }
    });
    const torsoMesh = markNamedPart(makeMesh('griffin_torso', torsoSpec.makeTorsoGeo(), matCoat));
    bodyPivot.add(torsoMesh);

    const sFront = torsoSpec.evalAtZ(L.frontZ);
    const sMid = torsoSpec.evalAtZ(L.saddleZ);
    const sRear = torsoSpec.evalAtZ(L.rearZ);
    const sWing = torsoSpec.evalAtZ(L.wingShoulderZ);

    // Ventral countershading belly patch (strictly inside [-0.55*halfL, +0.55*halfL])
    const bellyPatch = makeMesh('griffin_belly_patch', makeCurvedPatch(L.chestRx * 1.15, L.len * 0.56, 0.016 * S, 1.35 / S, 0.18 / S, { segX: 6, segY: 3, oval: 0.72 }), matBelly);
    bellyPatch.position.set(0, sMid.botY + 0.012 * S, 0.04 * S);
    bellyPatch.rotation.set(Math.PI * 0.5, 0, 0);
    bodyPivot.add(bellyPatch);

    // Feathered avian chest mantle & front ruff collar bridging eagle torso to lion body
    const chestMantle = makeMesh('griffin_chest_mantle', makeConformedSaddlePad(torsoSpec, L.frontZ - 0.16 * S, L.halfL * 0.82, {
        segZ: 6, segA: 12, spanAngleDeg: 140, thickness: 0.018 * S, clearance: 0.006 * S
    }), matPlume);
    bodyPivot.add(chestMantle);

    for (let i = 0; i < 5; i++) {
        const ang = ((i - 2) / 2) * 0.72;
        const fPt = torsoSpec.evalSurfaceAt(L.halfL * 0.74, Math.PI - ang, 0.006 * S);
        const ruff = makeMesh(`griffin_chest_ruff_${i}`, makeFeatherGeo(0.20 * S, 0.082 * S, 0.016 * S, { segL: 4, ringPts: 6, droop: 0.045 * S, style: 'avian_organic' }), i % 2 === 0 ? matPlume : matBelly);
        ruff.position.set(fPt[0], fPt[1], fPt[2]);
        ruff.rotation.set(Math.PI * 0.62, ang * 0.55, 0);
        bodyPivot.add(ruff);
    }

    // Static haunch muscle bulges blended into torso
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const haunch = makeMesh(`griffin_haunch_${side}`, makeSmoothBlob(0.145 * S, { wSeg: 10, hSeg: 8, amp: 0.06, scaleX: 0.72, scaleY: 1.12, scaleZ: 1.18, seed: side === 'l' ? 11 : 17 }), matCoat);
        haunch.position.set(sgn * (sRear.rx * 0.74), sRear.cy - 0.04 * S, L.rearZ - 0.02 * S);
        bodyPivot.add(haunch);
        blendSeamNormals(haunch, null, torsoMesh, null, 0.06 * S);
    }

    // Avian-raptor neck & head
    const headSpec = {
        headProfile: 'avian_raptor',
        headLen: L.headLen,
        craniumW: 0.21 * S,
        craniumH: 0.21 * S,
        snoutW: 0.088 * S,
        snoutH: 0.095 * S,
        snoutDrop: 0.055 * S,
        browRidge: 0.024 * S
    };
    const neckRes = buildCreatureNeck(torsoSpec, bodyPivot, matPlume, {
        scale: S,
        name: 'griffin_neck',
        zNeck: L.halfL * 0.80,
        neckH: L.neckH,
        neckFwd: L.neckFwd,
        rBase: 0.175 * S,
        rMid: 0.135 * S,
        rTip: 0.095 * S,
        craniumW: headSpec.craniumW,
        craniumH: headSpec.craniumH,
        boneCount: 3
    });

    // Dorsal neck hackle feathers (strictly via evalNeckAt on bones[0..boneCount-2])
    for (const [idx, uVal] of [0.24, 0.48, 0.70].entries()) {
        const info = neckRes.evalNeckAt(uVal, 0.004 * S);
        const hackle = makeMesh(`griffin_neck_hackle_${idx}`, makeFeatherGeo(0.19 * S, 0.068 * S, 0.015 * S, { segL: 4, ringPts: 6, droop: 0.03 * S }), idx === 1 ? matWingDark : matPlume);
        hackle.position.set(...info.localPos);
        hackle.rotation.set(-Math.PI * 0.72, 0, 0);
        info.bone.add(hackle);
    }

    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckRes.tipBone, [0, 0, 0], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-30, 35], y: [-50, 50], z: [-22, 22] }
    }));
    const headOffset = makeBoneOffset(headPivot, 'head_pose_offset', [0.16, 0, 0], [0, 0, 0], { isPreview: false });
    const headMesh = markNamedPart(makeMesh('griffin_head', makeCreatureHeadLoft(headSpec), matPlume));
    headOffset.add(headMesh);

    const facialRes = buildCreatureFacialFeatures(headSpec, headMesh, headPivot, {
        skin: matPlume, primary: matPlume, trim: matWingDark, horn: matBeak
    }, {
        faceHost: headOffset,
        archetypeRole: 'avian_raptor',
        irisColor: pal.iris,
        pupilShape: 'round',
        hasArticulatedJaw: true,
        browFierceness: 0.68
    });

    // Sculpted hooked eagle beak cap anchored cleanly to upper raptor snout
    const beakTipPt = evalCreatureHeadPoint(headSpec, 0.94, 0, -0.006 * S);
    const beakMidPt = evalCreatureHeadPoint(headSpec, 0.68, 0, -0.008 * S);
    const beakBasePt = evalCreatureHeadPoint(headSpec, 0.46, 0, -0.012 * S);
    const upperBeakHook = markNamedPart(makeMesh('griffin_beak_hook', makeTaperedTube([
        [0, beakBasePt[1] - 0.008 * S, beakBasePt[2]],
        [0, beakMidPt[1] - 0.006 * S, beakMidPt[2] + 0.014 * S],
        [0, beakTipPt[1] - 0.012 * S, beakTipPt[2] + 0.032 * S],
        [0, beakTipPt[1] - 0.058 * S, beakTipPt[2] + 0.038 * S]
    ], [0.052 * S, 0.044 * S, 0.028 * S, 0.007 * S], 10, 8, { profile: 'd_trim', aspect: 1.18, normalHint: [0, 1, 0] }), matBeak));
    headOffset.add(upperBeakHook);

    // Swept-back iconic griffin ear tufts (pivoted under headOffset) + cheek plumage
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earPt = evalCreatureHeadPoint(headSpec, 0.24, sgn * 56, -0.012 * S);
        const earPivot = mountPivotAtLocal(`ear_${side}_pivot`, headOffset, earPt, {
            role: 'ear_twitch', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-18, 22], z: [-20, 20] }
        });
        const earTuft = makeMesh(`griffin_ear_tuft_${side}`, makeFeatherGeo(0.22 * S, 0.062 * S, 0.016 * S, { segL: 4, ringPts: 6, droop: -0.02 * S, side }), matWingDark);
        earTuft.rotation.set(Math.PI * 0.84, sgn * 0.28, sgn * 0.24);
        earPivot.add(earTuft);

        const cheekPt = evalCreatureHeadPoint(headSpec, 0.28, sgn * 96, -0.010 * S);
        const cheekTuft = makeMesh(`griffin_cheek_tuft_${side}`, makeFeatherGeo(0.14 * S, 0.052 * S, 0.014 * S, { segL: 4, ringPts: 6, droop: 0.02 * S, side }), matPlume);
        cheekTuft.position.set(...cheekPt);
        cheekTuft.rotation.set(Math.PI * 0.92, sgn * 0.42, sgn * 0.15);
        headOffset.add(cheekTuft);
    }

    // Conformed chamfron & brow gem (Tier >= 2)
    const chamfronClearance = 0.012 * S;
    const chamfronThick = 0.012 * S;
    const chamfronCrest = armorTier >= 3 ? 0.018 * S : 0.012 * S;
    if (armorTier >= 2) {
        headOffset.add(markNamedPart(makeMesh('griffin_chamfron', makeConformedHeadArmor(headSpec, {
            tStart: 0.16, tEnd: 0.68, clearance: chamfronClearance, thickness: chamfronThick,
            spanAngleDeg: 70, crestHeight: chamfronCrest
        }), matArmor)));
    }
    const browGemPt = evalCreatureHeadPoint(headSpec, 0.36, 0, armorTier >= 2 ? (chamfronClearance + chamfronThick + chamfronCrest + 0.005 * S) : 0.008 * S);
    const browGem = makeMesh('griffin_brow_gem', makeSmoothBlob(0.024 * S, { wSeg: 8, hSeg: 6, amp: 0.0, scaleX: 0.78, scaleY: 0.56, scaleZ: 1.18 }), matGem);
    browGem.position.set(...browGemPt);
    headOffset.add(browGem);

    if (armorTier >= 3) {
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const finPt = evalCreatureHeadPoint(headSpec, 0.28, sgn * 36, chamfronClearance + chamfronThick + 0.004 * S);
            const crownFin = makeMesh(`griffin_crown_fin_${side}`, makeFeatherGeo(0.14 * S, 0.036 * S, 0.010 * S, { segL: 4, ringPts: 6, side, style: 'seraphim_mecha' }), matArmor);
            crownFin.position.set(...finPt);
            crownFin.rotation.set(Math.PI * 0.78, sgn * 0.22, sgn * 0.18);
            headOffset.add(crownFin);
        }
    }

    // Articulated feathered avian wings (creature_body horizontal M-arch & Z-fold)
    let wingSpanEst = 0;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const chain = makeBackMountWingChain(side, bodyPivot, {
            space: 'creature_body',
            wingType: 'avian',
            scale: S,
            scapulaPos: [sgn * (sWing.rx * 0.74), sWing.topY - 0.06 * S, L.wingShoulderZ],
            humerusLength: L.wingHumerus,
            radiusLength: L.wingRadius,
            manusLength: L.wingManus,
            foldAmount: wingFold
        });
        buildAvianWingPlumage(chain, {
            primary: matWingDark,
            covert: matPlume,
            tip: matWingTip,
            frame: matPlume
        }, {
            scale: S,
            style: 'avian_organic',
            scapularCount: 4,
            secondaryCount: 6,
            primaryCount: 6,
            chordScale: 1.05
        });
        if (armorTier >= 2) {
            const spaulder = makeMesh(`griffin_wing_spaulder_${side}`, makeCurvedPatch(0.22 * S, 0.16 * S, 0.016 * S, 1.8 / S, 1.1 / S, { segX: 6, segY: 4, oval: 0.75 }), matArmor);
            spaulder.position.set(sgn * 0.06 * S, 0.055 * S, 0.03 * S);
            spaulder.rotation.set(-0.32, sgn * 0.24, -sgn * 0.35);
            chain.shoulderHost.add(spaulder);
        }
        wingSpanEst = Math.max(wingSpanEst, Math.abs(chain.jointPositionsInHub[3][0]) * 2.35);
    }

    // 4 Digitigrade Quadruped Legs: Eagle Talons (Front) + Lion Paws (Rear)
    const deg = Math.PI / 180;
    let frontLegLen = L.hipY - 0.07 * S;
    let rearLegLen = L.hipY - 0.07 * S;
    for (const [prefix, isFront, zPos] of [['f', true, L.frontZ], ['r', false, L.rearZ]]) {
        const restX = isFront ? 11 : -18;
        const lowerX = isFront ? -15 : 38;
        const ankleX = isFront ? -5 : -20;
        const a1 = restX * deg, a2 = (restX + lowerX) * deg, a3 = (restX + lowerX + ankleX) * deg;
        const cosSum = Math.cos(a1) * 0.42 + Math.cos(a2) * 0.36 + Math.cos(a3) * 0.22;
        const sLeg = torsoSpec.evalAtZ(zPos);
        const originY = sLeg.cy - sLeg.ry * 0.22;
        const totalDrop = (L.hipY + originY - 0.06 * S) / Math.max(0.6, cosSum);
        if (isFront) frontLegLen = totalDrop;
        else rearLegLen = totalDrop;

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, isFront ? matPlume : matCoat, {
                digitigrade: true,
                upperLen: totalDrop * 0.42,
                lowerLen: totalDrop * 0.36,
                tarsusLen: totalDrop * 0.22,
                rTop: (isFront ? 0.115 : 0.125) * S,
                rJoint: 0.072 * S,
                rEnd: 0.052 * S,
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

            const foot = makeSculptedPawOrHoof(
                `${isFront ? 'talon' : 'paw'}_${prefix}${side}`,
                isFront ? 'reptile_talon' : 'feline_paw',
                isFront ? { primary: matBeak, claw: matClaw } : { primary: matCoat, claw: matClaw, pad: matLeather },
                { scale: S * 1.04 }
            );
            foot.position.set(...leg.footLocalPos);
            foot.rotation.set(...leg.footWorldFlatRot);
            leg.ankleBone.add(foot);

            if (armorTier >= 3) {
                const greave = makeMesh(`griffin_greave_${prefix}${side}`, makeConformedLimbCuff(leg, {
                    segment: 'lower', yStartFrac: 0.16, yEndFrac: 0.84,
                    clearance: 0.012 * S, flareTop: 0.008 * S, flareBot: 0.004 * S
                }), matArmor);
                leg.lowerAttachFrame.add(greave);
            }
        }
    }

    // Lion tail with sculpted dark tuft (+ gilded clasp at Tier 3)
    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matCoat, {
        scale: S,
        style: 'terrestrial',
        name: 'griffin_tail',
        points: [[0, 0, 0], [0, -0.10 * S, -0.24 * S], [0, -0.22 * S, -0.46 * S], [0, -0.16 * S, -0.66 * S]],
        radii: [0.048 * S, 0.036 * S, 0.028 * S, 0.022 * S],
        boneCount: 3,
        bonePrefix: 'tail'
    });
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-28, 32], y: [-40, 40] } });
    }
    const tuftGeo = makeLatheProfile([
        [0, -0.02 * S], [0.024 * S, 0.0], [0.068 * S, 0.06 * S],
        [0.056 * S, 0.14 * S], [0.022 * S, 0.21 * S], [0, 0.25 * S]
    ], 10);
    const tailTuft = markNamedPart(makeMesh('griffin_tail_tuft', tuftGeo, matWingDark));
    tailTuft.rotation.set(-Math.PI * 0.48, 0, 0);
    tailRes.tipBone.add(tailTuft);
    if (armorTier >= 3) {
        const tailClasp = makeMesh('griffin_tail_clasp', makeRoundedBox(0.062 * S, 0.062 * S, 0.044 * S, 0.018 * S, 2, 2.5), matArmor);
        tailClasp.position.set(0, 0, 0.005 * S);
        tailRes.tipBone.add(tailClasp);
    }

    // Saddle, Hero Asymmetry (flank bedroll + opposite satchel), Breastplate & Barding
    if (armorTier >= 1) {
        const saddleCloth = markNamedPart(makeMesh('griffin_saddle_cloth', makeConformedSaddlePad(torsoSpec, L.saddleZ - 0.22 * S, L.saddleZ + 0.18 * S, {
            thickness: 0.020 * S, clearance: 0.008 * S, spanAngleDeg: 118
        }), matCloth));
        bodyPivot.add(saddleCloth);

        const saddleSeat = markNamedPart(makeMesh('griffin_saddle_seat', makeConformedSaddlePad(torsoSpec, L.saddleZ - 0.17 * S, L.saddleZ + 0.14 * S, {
            thickness: 0.022 * S, clearance: 0.030 * S, spanAngleDeg: 86
        }), matLeather));
        bodyPivot.add(saddleSeat);

        const pommelPt = torsoSpec.evalSurfaceAt(L.saddleZ + 0.15 * S, 0, 0.054 * S);
        const pommel = makeMesh('griffin_saddle_pommel', makeRoundedBox(0.24 * S, 0.095 * S, 0.065 * S, 0.024 * S, 2, 2.4), matLeather);
        pommel.position.set(...pommelPt);
        pommel.rotation.set(-0.24, 0, 0);
        bodyPivot.add(pommel);

        const cantlePt = torsoSpec.evalSurfaceAt(L.saddleZ - 0.18 * S, 0, 0.060 * S);
        const cantle = makeMesh('griffin_saddle_cantle', makeRoundedBox(0.28 * S, 0.11 * S, 0.068 * S, 0.026 * S, 2, 2.4), matLeather);
        cantle.position.set(...cantlePt);
        cantle.rotation.set(0.28, 0, 0);
        bodyPivot.add(cantle);

        // Hero Asymmetric Accent 1: Right-flank rolled expedition bedroll
        buildSaddleBedroll('griffin_bedroll_r', torsoSpec, { cloth: matCloth, strap: matLeather, buckle: matArmor }, {
            scale: S, zCenter: L.saddleZ - 0.24 * S, placement: 'flank_longitudinal', side: 'r', parent: bodyPivot
        });

        // Hero Asymmetric Accent 2: Left-flank courier scroll satchel
        const satFrame = torsoSpec.evalSurfaceFrameAt(L.saddleZ - 0.21 * S, Math.PI * 0.42, 0.032 * S);
        const satchel = markNamedPart(makeMesh('griffin_satchel_l', makeRoundedBox(0.088 * S, 0.16 * S, 0.19 * S, 0.022 * S, 2, 2.3), matLeather));
        satchel.position.set(...satFrame.pos);
        satchel.rotation.set(...satFrame.rotLongitudinal);
        bodyPivot.add(satchel);
        const satchelClasp = makeMesh('griffin_satchel_clasp_l', makeRoundedBox(0.022 * S, 0.044 * S, 0.052 * S, 0.008 * S, 1, 2.4), matArmor);
        satchelClasp.position.set(0.042 * S, 0.01 * S, 0);
        satchel.add(satchelClasp);

        // Breast cinch harness & heraldic chest medallion
        const pChestL = torsoSpec.evalSurfaceAt(L.saddleZ + 0.16 * S, Math.PI * 0.48, 0.012 * S);
        const pChestC = torsoSpec.evalSurfaceAt(L.halfL * 0.80, Math.PI * 0.96, 0.022 * S);
        const pChestR = torsoSpec.evalSurfaceAt(L.saddleZ + 0.16 * S, -Math.PI * 0.48, 0.012 * S);
        const breastStrap = makeMesh('griffin_breast_strap', makeTaperedTube([
            pChestL,
            [pChestL[0] * 0.82, pChestC[1] + 0.04 * S, L.frontZ + 0.16 * S],
            pChestC,
            [pChestR[0] * 0.82, pChestC[1] + 0.04 * S, L.frontZ + 0.16 * S],
            pChestR
        ], 0.024 * S, 14, 6, { profile: 'strap', aspect: 0.42 }), matLeather);
        bodyPivot.add(breastStrap);

        const medallion = markNamedPart(makeMesh('griffin_chest_medallion', makeRoundedBox(0.145 * S, 0.145 * S, 0.032 * S, 0.042 * S, 2, 2.6), matArmor));
        medallion.position.set(0, pChestC[1] + 0.012 * S, pChestC[2] + 0.024 * S);
        medallion.rotation.set(0.22, 0, 0);
        bodyPivot.add(medallion);
        mountSurfaceDecal('griffin_crest_decal', medallion, matCrestDecal, [0.115 * S, 0.115 * S], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: medallion
        });
    }

    if (armorTier >= 2) {
        const chestPt = torsoSpec.evalSurfaceAt(L.halfL * 0.78, Math.PI * 0.86, 0.018 * S);
        const breastplate = markNamedPart(makeMesh('griffin_breastplate', makeCurvedPatch(0.32 * S, 0.24 * S, 0.018 * S, 1.65 / S, 1.15 / S, { segX: 6, segY: 4, oval: 0.72 }), matArmor));
        breastplate.position.set(0, chestPt[1] + 0.025 * S, chestPt[2] + 0.012 * S);
        breastplate.rotation.set(0.28, 0, 0);
        bodyPivot.add(breastplate);

        const chestCore = makeMesh('griffin_chest_gem', makeSmoothBlob(0.030 * S, { wSeg: 8, hSeg: 6, amp: 0.0, scaleX: 0.86, scaleY: 1.05, scaleZ: 0.56 }), matGem);
        chestCore.position.set(0, 0.02 * S, 0.020 * S);
        breastplate.add(chestCore);
    }

    if (armorTier >= 3) {
        const croupBarding = markNamedPart(makeMesh('griffin_croup_barding', makeConformedSaddlePad(torsoSpec, L.rearZ - 0.14 * S, L.rearZ + 0.14 * S, {
            thickness: 0.018 * S, clearance: 0.012 * S, spanAngleDeg: 112
        }), matArmor));
        bodyPivot.add(croupBarding);
    }

    // Standard Mount Sockets & Swinging Stirrups
    const seatPt = torsoSpec.evalSurfaceAt(L.saddleZ, 0, armorTier >= 1 ? 0.056 * S : 0.022 * S);
    addSocket('rider_seat', bodyPivot, seatPt, [0, 0, 0], { accepts: ['character_rider'] });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const stPivot = mountPivotAtLocal(`stirrup_${side}_pivot`, bodyPivot, [sgn * (sMid.rx + 0.024 * S), sMid.cy + 0.04 * S, L.saddleZ + 0.05 * S], {
            role: 'stirrup_swing', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-25, 35], z: [-15, 25] }
        });
        if (armorTier >= 1) {
            const strap = makeMesh(`stirrup_strap_${side}`, makeRoundedBox(0.022 * S, 0.28 * S, 0.042 * S, 0.008 * S, 1, 2.4), matLeather);
            strap.position.set(0, -0.14 * S, 0);
            stPivot.add(strap);
            const iron = makeMesh(`stirrup_iron_${side}`, makeRoundedBox(0.036 * S, 0.095 * S, 0.095 * S, 0.014 * S, 2, 2.6), matArmor);
            iron.position.set(0, -0.31 * S, 0);
            stPivot.add(iron);
        }
        addSocket(`stirrup_${side}`, stPivot, [0, -0.34 * S, 0], [0, 0, 0], { accepts: ['character_foot_ik'] });
        addSocket(`bridle_${side}`, headOffset, [sgn * 0.068 * S, -0.02 * S, L.headLen * 0.56], [0, 0, 0], { accepts: ['reins_anchor'] });
        addSocket(`saddlebag_${side}`, bodyPivot, torsoSpec.evalSurfaceAt(L.saddleZ - 0.20 * S, sgn * Math.PI * 0.42, 0.045 * S), [0, sgn * Math.PI * 0.5, 0], { accepts: ['pickup', 'prop_small'] });
    }

    const headTopPt = evalCreatureHeadPoint(headSpec, 0.22, 0, 0.025 * S);
    addSocket('head_top', headOffset, headTopPt, [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    const mouthHost = (facialRes && facialRes.jawPivot) ? facialRes.jawPivot : headOffset;
    const mouthPos = (facialRes && facialRes.jawMouthAnchorLocal) ? facialRes.jawMouthAnchorLocal : [0, -0.04 * S, L.headLen * 0.86];
    addSocket('mouth_fx', mouthHost, mouthPos, [0, 0, 0], { accepts: ['vfx_breath'] });

    // Analytical Colliders
    addAutoCollider(animGroup, { name: 'col_griffin_body', type: 'capsule', parentNode: animGroup, layer: 'creature', axis: 'z' });
    addAutoCollider(headOffset, { name: 'col_griffin_head', type: 'sphere', parentNode: headOffset, layer: 'creature' });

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
            stirrupDropY: Number((0.34 * S).toFixed(4)),
            wingSpan: Number(wingSpanEst.toFixed(4))
        }
    });
}