// Asset: armored_war_boar | Pack: mounts_riding | OpenPoly3D V1.0 Recipe
// Quadruped armored war boar mount with sculpted tusks, bristle mane, 3-tier barding, and full rider sockets.

export const meta = {
    id: 'armored_war_boar',
    name: 'Armored War Boar',
    pack: 'mounts_riding',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rideable_mount', 'equippable_sockets'],
    sceneTags: ['mount', 'boar', 'war_boar', 'armored', 'fantasy', 'quadruped'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ironhide_tusker', options: ['ironhide_tusker', 'crimson_juggernaut', 'frostfang_raider'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 1.44, min: 1.28, max: 1.62, step: 0.06 },
        hornOrCrestScale: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.35, step: 0.1 },
        armorTier: { type: 'number', group: 'structure', default: 2, min: 0, max: 3, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Ironhide Tusker', values: { colorway: 'ironhide_tusker', accentColor: '', bodyLength: 1.44, hornOrCrestScale: 1.0, armorTier: 2, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Wild Razortusk', values: { colorway: 'ironhide_tusker', accentColor: '', bodyLength: 1.28, hornOrCrestScale: 0.75, armorTier: 0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Siege Juggernaut', values: { colorway: 'crimson_juggernaut', accentColor: '', bodyLength: 1.62, hornOrCrestScale: 1.35, armorTier: 3, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Runic Frostfang', values: { colorway: 'frostfang_raider', accentColor: '#00E5FF', bodyLength: 1.46, hornOrCrestScale: 1.15, armorTier: 2, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Outrider Boar', values: { colorway: 'crimson_juggernaut', accentColor: '#FF9E2C', bodyLength: 1.50, hornOrCrestScale: 0.9, armorTier: 1, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['dwarf_war_rider', 'iron_battle_axe', 'nordic_war_camp', 'armored_supply_cart'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, lodSeg, strictLayout, rand,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset, mountPivotAtLocal,
        createCreatureTorsoSpec, makeCreatureHeadLoft, evalCreatureHeadPoint, buildCreatureFacialFeatures,
        buildCreatureNeck, buildCreatureTail, blendSeamNormals,
        makeConformedHeadArmor, makeConformedSaddlePad, makeConformedLimbCuff, buildSaddleBedroll,
        makeSkinnedLimb, makeSculptedPawOrHoof,
        makeRoundedBox, makeLatheProfile, makeTaperedTube, makeCurvedPatch, makeSmoothBlob,
        makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ironhide_tusker', 'crimson_juggernaut', 'frostfang_raider'], 'ironhide_tusker');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 1.28, 1.62, 1.44);
    const hornOrCrestScale = clamp(options.hornOrCrestScale, 0.75, 1.35, 1.0);
    const armorTier = clampInt(options.armorTier, 0, 3, 2);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, hornOrCrestScale, armorTier, nightMode, scale: S });

    const PALETTES = {
        ironhide_tusker: {
            hide: '#4E3B31', hideBelly: '#8B6E5B', mane: '#261D19', snout: '#78574E',
            ivory: '#EDE1C8', hoof: '#262322', leather: '#5A3A22', cloth: '#9B2D30',
            steel: '#5A636E', brass: '#D4A24C', eye: '#D97B29', rune: '#FF9E2C'
        },
        crimson_juggernaut: {
            hide: '#3D2926', hideBelly: '#7A544A', mane: '#1F1413', snout: '#6E4540',
            ivory: '#F2E5C9', hoof: '#1E1A1A', leather: '#47281B', cloth: '#B8323B',
            steel: '#3E434C', brass: '#E0AE46', eye: '#E84A3C', rune: '#FF4E2A'
        },
        frostfang_raider: {
            hide: '#5C646E', hideBelly: '#9BA5B0', mane: '#2D343E', snout: '#6D6770',
            ivory: '#F0F4F8', hoof: '#252B33', leather: '#4A392E', cloth: '#2C5D8A',
            steel: '#8A98A8', brass: '#C7B07B', eye: '#38B6FF', rune: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.ironhide_tusker;
    const runeHex = resolveHex(accentColor, pal.rune);

    const L = strictLayout({
        S,
        len: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.36 * S,
        chestRy: 0.38 * S,
        hipY: 0.74 * S,
        frontZ: bodyLength * 0.30 * S,
        rearZ: -bodyLength * 0.30 * S,
        saddleZ: -0.02 * S,
        headLen: 0.50 * S,
        craniumW: 0.27 * S,
        craniumH: 0.28 * S,
        snoutW: 0.148 * S,
        snoutH: 0.146 * S,
        neckH: 0.20 * S,
        neckFwd: 0.24 * S,
        tuskScale: hornOrCrestScale,
        armorTier,
        rBoss: 0.082 * S,
        rRivet: 0.011 * S
    });

    const matHide = makeMat('mat_boar_hide', 'organic_skin', {
        color: pal.hide, roughness: 0.78, metalness: 0.02, microKind: 'hide_wrinkle', aoMode: 'warm'
    });
    const matBelly = makeMat('mat_boar_belly', 'organic_skin', {
        color: pal.hideBelly, roughness: 0.82, metalness: 0.01, microKind: 'hide_wrinkle', aoMode: 'warm'
    });
    const matMane = makeMat('mat_boar_mane', 'cloth_accent', {
        color: pal.mane, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matSnout = makeMat('mat_boar_snout', 'organic_skin', {
        color: pal.snout, roughness: 0.44, metalness: 0.03, aoMode: 'warm'
    });
    const matIvory = makeMat('mat_boar_ivory', 'stone_mineral', {
        color: pal.ivory, roughness: 0.42, metalness: 0.04, microKind: 'horn_bone'
    });
    const matHoof = makeMat('mat_boar_hoof', 'secondary_trim', {
        color: pal.hoof, roughness: 0.52, metalness: 0.04, microKind: 'horn_bone'
    });
    const matLeather = makeMat('mat_boar_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather'
    });
    const matCloth = makeMat('mat_boar_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matSteel = makeMat('mat_boar_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88, weathering: 'subtle'
    });
    const matBrass = makeMat('mat_boar_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matRune = makeMat('mat_boar_rune', 'emissive_core', {
        color: runeHex, roughness: 0.14, metalness: 0.12,
        emissive: runeHex, emissiveIntensity: nightMode ? 1.4 : 0.22,
        dayEmissive: runeHex, dayEmissiveIntensity: 0.22,
        nightEmissive: runeHex, nightEmissiveIntensity: 1.4,
        nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_boar_crest_decal', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5, rad = w * 0.44;
        ctx2d.fillStyle = pal.cloth;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = w * 0.055;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rad * 0.88, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = pal.ivory;
        for (const sgn of [-1, 1]) {
            ctx2d.beginPath();
            ctx2d.moveTo(cx + sgn * w * 0.06, cy + h * 0.18);
            ctx2d.quadraticCurveTo(cx + sgn * w * 0.30, cy + h * 0.12, cx + sgn * w * 0.24, cy - h * 0.22);
            ctx2d.quadraticCurveTo(cx + sgn * w * 0.16, cy + h * 0.02, cx + sgn * w * 0.04, cy + h * 0.04);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = pal.brass;
        ctx2d.beginPath();
        ctx2d.moveTo(cx, cy - h * 0.24);
        ctx2d.lineTo(cx + w * 0.10, cy + h * 0.02);
        ctx2d.lineTo(cx, cy + h * 0.20);
        ctx2d.lineTo(cx - w * 0.10, cy + h * 0.02);
        ctx2d.closePath();
        ctx2d.fill();
    }, { size: 256, clipCircle: true, roughness: 0.36, metalness: 0.22 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ironhide_tusker;
        const r = rHex(applied.accentColor, p.rune);
        if (matByName.mat_boar_hide) matByName.mat_boar_hide.color.set(p.hide);
        if (matByName.mat_boar_belly) matByName.mat_boar_belly.color.set(p.hideBelly);
        if (matByName.mat_boar_mane) matByName.mat_boar_mane.color.set(p.mane);
        if (matByName.mat_boar_snout) matByName.mat_boar_snout.color.set(p.snout);
        if (matByName.mat_boar_ivory) matByName.mat_boar_ivory.color.set(p.ivory);
        if (matByName.mat_boar_leather) matByName.mat_boar_leather.color.set(p.leather);
        if (matByName.mat_boar_cloth) matByName.mat_boar_cloth.color.set(p.cloth);
        if (matByName.mat_boar_steel) matByName.mat_boar_steel.color.set(p.steel);
        if (matByName.mat_boar_brass) matByName.mat_boar_brass.color.set(p.brass);
        if (matByName.mat_boar_rune) {
            matByName.mat_boar_rune.color.set(r);
            setDayEmissive(matByName.mat_boar_rune, r, 0.22);
            setNightEmissive(matByName.mat_boar_rune, r, 1.4);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-18, 18], y: [-32, 32], z: [-14, 14] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.90, 0.84, 0.045 * S, {
        proportionMode: 'heroic_steed',
        dorsalRidge: 0.08,
        sternalKeel: 0.15,
        bellyFlat: 0.06,
        muscleProfile: { pectoralBulge: 0.18, ribFluting: 0.06, flankTuck: 0.08, haunchFlare: 0.15 }
    });
    const torsoMesh = markNamedPart(makeMesh('boar_torso', torsoSpec.makeTorsoGeo({ tubularSeg: lodSeg(20, 12), radialSeg: lodSeg(16, 10) }), matHide));
    bodyPivot.add(torsoMesh);

    const sBelly = torsoSpec.evalAtZ(0);
    const bellyPatchGeo = makeCurvedPatch(sBelly.rx * 1.15, L.len * 0.56, 0.014 * S, 1.9 / S, 0.25 / S, { segX: 6, segY: 3, oval: 0.78 });
    const bellyPatch = makeMesh('boar_belly_patch', bellyPatchGeo, matBelly);
    bellyPatch.position.set(0, sBelly.botY + 0.016 * S, 0);
    bellyPatch.rotation.x = Math.PI * 0.5;
    bodyPivot.add(bellyPatch);
    bellyPatchGeo.dispose();

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const sFront = torsoSpec.evalAtZ(L.frontZ * 0.88);
        const sRear = torsoSpec.evalAtZ(L.rearZ * 0.88);
        const scapGeo = makeSmoothBlob(0.18 * S, { wSeg: lodSeg(10, 8), hSeg: lodSeg(8, 6), scaleX: 0.65, scaleY: 1.05, scaleZ: 1.15, amp: 0.06, seed: sgn > 0 ? 11 : 23 });
        const scapMesh = makeMesh(`boar_scapula_${side}`, scapGeo, matHide);
        scapMesh.position.set(sgn * (sFront.rx * 0.66), sFront.cy + 0.02 * S, L.frontZ * 0.88);
        bodyPivot.add(scapMesh);
        scapMesh.updateMatrixWorld(true);
        torsoMesh.updateMatrixWorld(true);
        blendSeamNormals(scapMesh, scapMesh.matrixWorld, torsoMesh, torsoMesh.matrixWorld, 0.08 * S);

        const haunchGeo = makeSmoothBlob(0.19 * S, { wSeg: lodSeg(10, 8), hSeg: lodSeg(8, 6), scaleX: 0.68, scaleY: 1.02, scaleZ: 1.12, amp: 0.05, seed: sgn > 0 ? 31 : 47 });
        const haunchMesh = makeMesh(`boar_haunch_${side}`, haunchGeo, matHide);
        haunchMesh.position.set(sgn * (sRear.rx * 0.64), sRear.cy - 0.01 * S, L.rearZ * 0.88);
        bodyPivot.add(haunchMesh);
        haunchMesh.updateMatrixWorld(true);
        blendSeamNormals(haunchMesh, haunchMesh.matrixWorld, torsoMesh, torsoMesh.matrixWorld, 0.08 * S);
    }

    const withersZs = [L.saddleZ + 0.24 * S, L.saddleZ + 0.34 * S, L.saddleZ + 0.44 * S, L.halfL * 0.78];
    for (let i = 0; i < withersZs.length; i++) {
        const wz = clamp(withersZs[i], L.saddleZ + 0.20 * S, L.halfL * 0.82, L.halfL * 0.65);
        const surf = torsoSpec.evalSurfaceAt(wz, 0, -0.012 * S);
        const tuftH = (0.095 + i * 0.014) * S * L.tuskScale;
        const tuftGeo = makeTaperedTube(
            [[0, 0, 0], [0, tuftH * 0.55, -0.02 * S], [0, tuftH, -0.065 * S]],
            [0.032 * S, 0.024 * S, 0.008 * S],
            { tubularSeg: 5, radialSeg: 6, profile: 'd_trim', aspect: 1.35, normalHint: [0, 0, -1] }
        );
        const tuft = makeMesh(`boar_withers_mane_${i}`, tuftGeo, matMane);
        tuft.position.set(...surf);
        tuft.rotation.z = (rand() - 0.5) * 0.08;
        bodyPivot.add(tuft);
        tuftGeo.dispose();
    }

    const headSpec = {
        headProfile: 'default',
        headLen: L.headLen,
        craniumW: L.craniumW,
        craniumH: L.craniumH,
        snoutW: L.snoutW,
        snoutH: L.snoutH,
        snoutDrop: 0.048 * S,
        browRidge: 0.14,
        orbitIndent: 0.10,
        cheekboneFlare: 0.16
    };
    const neckRes = buildCreatureNeck(torsoSpec, bodyPivot, matHide, {
        scale: S, name: 'boar_neck', zNeck: L.halfL * 0.80,
        neckH: L.neckH, neckFwd: L.neckFwd,
        rBase: L.chestRy * 0.58, rMid: L.chestRy * 0.50, rTip: L.craniumH * 0.46,
        craniumW: headSpec.craniumW, craniumH: headSpec.craniumH, boneCount: 3,
        limitsDeg: { x: [-22, 24], y: [-35, 35], z: [-16, 16] }
    });

    for (const [idx, uVal] of [0.24, 0.50, 0.74].entries()) {
        const info = neckRes.evalNeckAt(uVal, -0.008 * S);
        const mH = (0.105 - idx * 0.012) * S * L.tuskScale;
        const nTuftGeo = makeTaperedTube(
            [[0, 0, 0], [0, mH * 0.55, -0.022 * S], [0, mH, -0.06 * S]],
            [0.036 * S, 0.025 * S, 0.008 * S],
            { tubularSeg: 5, radialSeg: 6, profile: 'd_trim', aspect: 1.3, normalHint: [0, 0, -1] }
        );
        const nTuft = makeMesh(`boar_neck_mane_${idx}`, nTuftGeo, matMane);
        nTuft.position.set(...info.localPos);
        info.bone.add(nTuft);
        nTuftGeo.dispose();
    }

    const throatInfo = neckRes.evalNeckSurfaceAt(0.45, Math.PI, 0.004 * S);
    const jowlGeo = makeSmoothBlob(0.088 * S, { wSeg: 8, hSeg: 6, scaleX: 1.25, scaleY: 0.72, scaleZ: 1.15, amp: 0.05, seed: 53 });
    const jowlMesh = makeMesh('boar_throat_jowl', jowlGeo, matBelly);
    jowlMesh.position.set(...throatInfo.localPos);
    jowlMesh.rotation.x = throatInfo.rotX;
    throatInfo.bone.add(jowlMesh);
    jowlGeo.dispose();

    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckRes.tipBone, [0, 0, 0], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-26, 30], y: [-40, 40], z: [-18, 18] }
    }));
    const headOffset = makeBoneOffset(headPivot, 'head_pitch_offset', [0.34, 0, 0], [0, 0, 0], { isPreview: false });
    const headMesh = markNamedPart(makeMesh('boar_head', makeCreatureHeadLoft(headSpec), matHide));
    headOffset.add(headMesh);

    const faceRes = buildCreatureFacialFeatures(headSpec, headMesh, headPivot, {
        skin: matHide, trim: matMane, horn: matIvory, nostril: matHoof, teeth: matIvory
    }, {
        faceHost: headOffset, archetypeRole: 'default', irisColor: pal.eye,
        pupilShape: 'round', browFierceness: 0.78, hasArticulatedJaw: true, fangPairs: 0, skipNose: true
    });

    const snoutTipPt = evalCreatureHeadPoint(headSpec, 0.96, 0, 0.004 * S);
    const snoutDiscGeo = makeLatheProfile([
        [0, -0.022 * S], [0.068 * S, -0.020 * S], [0.078 * S, 0.002 * S],
        [0.072 * S, 0.020 * S], [0.054 * S, 0.024 * S], [0, 0.022 * S]
    ], lodSeg(14, 10), [1.08, 1.0, 0.92]);
    const snoutDisc = markNamedPart(makeMesh('boar_snout_disc', snoutDiscGeo, matSnout));
    snoutDisc.position.set(0, snoutTipPt[1] - 0.008 * S, snoutTipPt[2] - 0.006 * S);
    snoutDisc.rotation.x = Math.PI * 0.5;
    headOffset.add(snoutDisc);
    snoutDiscGeo.dispose();

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const nostGeo = makeRoundedBox(0.022 * S, 0.028 * S, 0.016 * S, 0.008 * S, 1, 2.4);
        const nost = makeMesh(`boar_nostril_${side}`, nostGeo, matHoof);
        nost.position.set(sgn * 0.028 * S, snoutTipPt[1] - 0.006 * S, snoutTipPt[2] + 0.012 * S);
        headOffset.add(nost);
        nostGeo.dispose();

        const earAnchor = evalCreatureHeadPoint(headSpec, 0.16, sgn * 54, -0.012 * S);
        const earPivot = mountPivotAtLocal(`ear_${side}_pivot`, headOffset, earAnchor, {
            role: 'ear_twitch', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-18, 22], z: [-20, 20] }
        });
        const earGeo = makeCurvedPatch(0.088 * S, 0.125 * S, 0.016 * S, 2.8 / S, 0.8 / S, { segX: 5, segY: 3, oval: 0.82 });
        const earMesh = makeMesh(`boar_ear_${side}`, earGeo, matHide);
        earMesh.position.set(sgn * 0.028 * S, 0.048 * S, -0.010 * S);
        earMesh.rotation.set(-0.28, sgn * 0.55, -sgn * 0.42);
        earPivot.add(earMesh);
        earGeo.dispose();

        const tuskRoot = evalCreatureHeadPoint(headSpec, 0.72, sgn * 96, -0.012 * S);
        const ts = L.tuskScale;
        const tuskPts = [
            [tuskRoot[0], tuskRoot[1] - 0.032 * S, tuskRoot[2]],
            [tuskRoot[0] + sgn * 0.075 * S * ts, tuskRoot[1] - 0.022 * S, tuskRoot[2] + 0.070 * S * ts],
            [tuskRoot[0] + sgn * 0.118 * S * ts, tuskRoot[1] + 0.045 * S * ts, tuskRoot[2] + 0.118 * S * ts],
            [tuskRoot[0] + sgn * 0.095 * S * ts, tuskRoot[1] + 0.145 * S * ts, tuskRoot[2] + 0.105 * S * ts]
        ];
        const tuskGeo = makeTaperedTube(tuskPts, [0.034 * S, 0.027 * S, 0.018 * S, 0.005 * S], {
            tubularSeg: lodSeg(12, 8), radialSeg: lodSeg(8, 6)
        });
        headOffset.add(markNamedPart(makeMesh(`boar_tusk_${side}`, tuskGeo, matIvory)));
        tuskGeo.dispose();

        const whetPts = [
            [tuskRoot[0] * 0.92, tuskRoot[1] - 0.008 * S, tuskRoot[2] - 0.020 * S],
            [tuskRoot[0] + sgn * 0.048 * S * ts, tuskRoot[1] - 0.002 * S, tuskRoot[2] + 0.012 * S],
            [tuskRoot[0] + sgn * 0.068 * S * ts, tuskRoot[1] + 0.028 * S * ts, tuskRoot[2] + 0.020 * S]
        ];
        const whetGeo = makeTaperedTube(whetPts, [0.018 * S, 0.013 * S, 0.004 * S], { tubularSeg: 6, radialSeg: 6 });
        headOffset.add(makeMesh(`boar_upper_tusk_${side}`, whetGeo, matIvory));
        whetGeo.dispose();

        if (side === 'l' || armorTier >= 3) {
            const bandGeo = makeLatheProfile([
                [0, -0.014 * S], [0.029 * S, -0.014 * S], [0.031 * S, 0], [0.029 * S, 0.014 * S], [0, 0.014 * S]
            ], 8);
            const band = makeMesh(`boar_tusk_band_${side}`, bandGeo, matBrass);
            band.position.set(tuskPts[1][0], tuskPts[1][1] + 0.010 * S, tuskPts[1][2] + 0.012 * S);
            band.rotation.set(0.55, 0, -sgn * 0.72);
            headOffset.add(band);
            bandGeo.dispose();
        }
        if (armorTier >= 3) {
            const capPts = [
                tuskPts[2],
                [tuskPts[3][0] - sgn * 0.005 * S, tuskPts[3][1] + 0.022 * S * ts, tuskPts[3][2] - 0.006 * S]
            ];
            const capGeo = makeTaperedTube(capPts, [0.022 * S, 0.005 * S], { tubularSeg: 5, radialSeg: 6 });
            headOffset.add(makeMesh(`boar_tusk_sheath_${side}`, capGeo, matSteel));
            capGeo.dispose();
        }
    }

    if (armorTier >= 2) {
        const chamfronGeo = makeConformedHeadArmor(headSpec, {
            tStart: 0.10, tEnd: 0.86, spanAngleDeg: 74, clearance: 0.014 * S, thickness: 0.018 * S, crestHeight: 0.022 * S
        });
        headOffset.add(markNamedPart(makeMesh('boar_chamfron', chamfronGeo, matSteel)));
        chamfronGeo.dispose();

        const browPt = evalCreatureHeadPoint(headSpec, 0.34, 0, 0.056 * S);
        const browBezelGeo = makeRoundedBox(0.056 * S, 0.044 * S, 0.068 * S, 0.010 * S, 1, 2.2);
        const browBezel = makeMesh('boar_brow_bezel', browBezelGeo, matBrass);
        browBezel.position.set(0, browPt[1], browPt[2]);
        browBezel.rotation.x = 0.24;
        headOffset.add(browBezel);
        browBezelGeo.dispose();

        const browGemGeo = makeRoundedBox(0.032 * S, 0.028 * S, 0.042 * S, 0.008 * S, 1, 2.4);
        const browGem = makeMesh('boar_brow_rune', browGemGeo, matRune);
        browGem.position.set(0, browPt[1] + 0.018 * S, browPt[2] + 0.008 * S);
        browGem.rotation.x = 0.24;
        headOffset.add(browGem);
        browGemGeo.dispose();

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const cheekPt = evalCreatureHeadPoint(headSpec, 0.42, sgn * 84, 0.012 * S);
            const cheekGeo = makeCurvedPatch(0.11 * S, 0.09 * S, 0.014 * S, 2.2 / S, 1.0 / S, { segX: 5, segY: 3, oval: 0.65 });
            const cheekPlate = makeMesh(`boar_cheek_plate_${side}`, cheekGeo, matSteel);
            cheekPlate.position.set(...cheekPt);
            cheekPlate.rotation.set(0.12, sgn * Math.PI * 0.48, 0);
            headOffset.add(cheekPlate);
            cheekGeo.dispose();
        }
    }

    const deg = Math.PI / 180;
    let frontLegLen = 0.62 * S;
    let rearLegLen = 0.62 * S;
    for (const [prefix, isFront, zPos] of [['f', true, L.frontZ], ['r', false, L.rearZ]]) {
        const restX = isFront ? 11 : -20;
        const lowerX = isFront ? -14 : 40;
        const ankleX = isFront ? -4 : -20;
        const a1 = restX * deg, a2 = (restX + lowerX) * deg, a3 = (restX + lowerX + ankleX) * deg;
        const cosSum = Math.cos(a1) * 0.42 + Math.cos(a2) * 0.36 + Math.cos(a3) * 0.22;
        const sLeg = torsoSpec.evalAtZ(zPos);
        const originY = sLeg.cy - sLeg.ry * 0.24;
        const totalDrop = (L.hipY + originY - 0.055 * S) / Math.max(0.6, cosSum);
        if (isFront) frontLegLen = totalDrop;
        else rearLegLen = totalDrop;

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, matHide, {
                digitigrade: true,
                upperLen: totalDrop * 0.42,
                lowerLen: totalDrop * 0.36,
                tarsusLen: totalDrop * 0.22,
                rTop: (isFront ? 0.128 : 0.122) * S,
                rJoint: 0.082 * S,
                rEnd: 0.062 * S,
                chubbyFlare: 0.22,
                profile: 'anatomical_leg',
                isLeg: true,
                origin: [sgn * (sLeg.rx * 0.68), originY, zPos],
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

            const hoof = makeSculptedPawOrHoof(`hoof_${prefix}${side}`, 'equine_hoof', { primary: matHide, claw: matHoof }, { scale: S * 1.05 });
            hoof.position.set(...leg.footLocalPos);
            hoof.rotation.set(...leg.footWorldFlatRot);
            leg.ankleBone.add(hoof);

            if (armorTier >= 2) {
                const greaveGeo = makeConformedLimbCuff(leg, {
                    segment: 'lower', yStartFrac: 0.14, yEndFrac: 0.82,
                    clearance: 0.014 * S, flareTop: 0.010 * S, flareBot: 0.006 * S, radialSeg: lodSeg(10, 8)
                });
                leg.lowerAttachFrame.add(makeMesh(`boar_greave_${prefix}${side}`, greaveGeo, matSteel));
                greaveGeo.dispose();

                const kneeBossGeo = makeRoundedBox(0.054 * S, 0.056 * S, 0.036 * S, 0.014 * S, 1, 2.3);
                const kneeBoss = makeMesh(`boar_knee_boss_${prefix}${side}`, kneeBossGeo, matBrass);
                kneeBoss.position.set(0, -totalDrop * 0.04, 0.068 * S);
                leg.lowerAttachFrame.add(kneeBoss);
                kneeBossGeo.dispose();
            }
        }
    }

    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matHide, {
        scale: S, style: 'terrestrial', name: 'boar_tail',
        points: [[0, 0, 0], [0, -0.05 * S, -0.13 * S], [0, -0.15 * S, -0.21 * S], [0, -0.23 * S, -0.17 * S]],
        radii: [0.036 * S, 0.025 * S, 0.017 * S, 0.011 * S],
        boneCount: 3, bonePrefix: 'tail'
    });
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-25, 30], y: [-35, 35] } });
    }
    const tailTuftGeo = makeLatheProfile([
        [0, 0], [0.028 * S, -0.025 * S], [0.042 * S, -0.075 * S], [0.022 * S, -0.125 * S], [0, -0.145 * S]
    ], lodSeg(10, 8));
    tailRes.tipBone.add(makeMesh('boar_tail_tuft', tailTuftGeo, matMane));
    tailTuftGeo.dispose();

    const sMid = torsoSpec.evalAtZ(L.saddleZ);
    const rRivet = L.rRivet;
    const rivetGeo = makeLatheProfile([[0, 0], [rRivet, 0.002 * S], [rRivet * 0.72, 0.012 * S], [0, 0.014 * S]], 6);

    if (armorTier >= 1) {
        const caparisonGeo = makeConformedSaddlePad(torsoSpec, L.saddleZ - 0.27 * S, L.saddleZ + 0.26 * S, {
            thickness: 0.016 * S, clearance: 0.008 * S, spanAngleDeg: 116
        });
        bodyPivot.add(markNamedPart(makeMesh('boar_caparison', caparisonGeo, matCloth)));
        caparisonGeo.dispose();

        const saddleGeo = makeConformedSaddlePad(torsoSpec, L.saddleZ - 0.21 * S, L.saddleZ + 0.20 * S, {
            thickness: 0.022 * S, clearance: 0.024 * S, spanAngleDeg: 78
        });
        bodyPivot.add(markNamedPart(makeMesh('boar_saddle', saddleGeo, matLeather)));
        saddleGeo.dispose();

        const pommelPt = torsoSpec.evalSurfaceAt(L.saddleZ + 0.19 * S, 0, 0.052 * S);
        const pommelGeo = makeRoundedBox(0.24 * S, 0.095 * S, 0.072 * S, 0.024 * S, 2, 2.3);
        const pommel = makeMesh('boar_saddle_pommel', pommelGeo, matLeather);
        pommel.position.set(0, pommelPt[1], pommelPt[2]);
        pommel.rotation.x = -0.22;
        bodyPivot.add(pommel);
        pommelGeo.dispose();

        const pommelCapGeo = makeRoundedBox(0.18 * S, 0.032 * S, 0.054 * S, 0.012 * S, 1, 2.4);
        const pommelCap = makeMesh('boar_pommel_trim', pommelCapGeo, matBrass);
        pommelCap.position.set(0, pommelPt[1] + 0.044 * S, pommelPt[2] + 0.006 * S);
        bodyPivot.add(pommelCap);
        pommelCapGeo.dispose();

        const cantlePt = torsoSpec.evalSurfaceAt(L.saddleZ - 0.20 * S, 0, 0.058 * S);
        const cantleGeo = makeRoundedBox(0.28 * S, 0.115 * S, 0.076 * S, 0.024 * S, 2, 2.3);
        const cantle = makeMesh('boar_saddle_cantle', cantleGeo, matLeather);
        cantle.position.set(0, cantlePt[1], cantlePt[2]);
        cantle.rotation.x = 0.26;
        bodyPivot.add(cantle);
        cantleGeo.dispose();

        const girthPts = [];
        for (let k = 0; k <= 12; k++) {
            const ang = -Math.PI + (k / 12) * Math.PI * 2;
            girthPts.push(torsoSpec.evalSurfaceAt(L.saddleZ + 0.04 * S, ang, 0.010 * S));
        }
        const girthGeo = makeTaperedTube(girthPts, 0.018 * S, { tubularSeg: 18, radialSeg: 6, closed: true, profile: 'strap' });
        bodyPivot.add(makeMesh('boar_girth_strap', girthGeo, matLeather));
        girthGeo.dispose();

        buildSaddleBedroll('boar_bedroll_r', torsoSpec, { cloth: matCloth, strap: matLeather, buckle: matBrass }, {
            scale: S, zCenter: L.saddleZ - 0.26 * S, placement: 'flank_longitudinal', side: 'r', parent: bodyPivot
        });

        const pouchFrame = torsoSpec.evalSurfaceFrameAt(L.saddleZ - 0.22 * S, 1.15, 0.032 * S);
        const pouchGeo = makeRoundedBox(0.11 * S, 0.16 * S, 0.20 * S, 0.024 * S, 2, 2.3);
        const pouch = markNamedPart(makeMesh('boar_satchel_l', pouchGeo, matLeather));
        pouch.position.set(...pouchFrame.pos);
        pouch.rotation.set(0, 0, -0.35);
        bodyPivot.add(pouch);
        pouchGeo.dispose();

        const claspGeo = makeRoundedBox(0.022 * S, 0.042 * S, 0.046 * S, 0.006 * S, 1, 2.4);
        const clasp = makeMesh('boar_satchel_clasp_l', claspGeo, matBrass);
        clasp.position.set(pouchFrame.pos[0] + 0.052 * S, pouchFrame.pos[1] - 0.01 * S, pouchFrame.pos[2]);
        bodyPivot.add(clasp);
        claspGeo.dispose();
    }

    if (armorTier >= 2) {
        const sChest = torsoSpec.evalAtZ(L.halfL * 0.72);
        const peytralGeo = makeCurvedPatch(sChest.rx * 1.65, sChest.ry * 1.15, 0.022 * S, 2.0 / S, 1.1 / S, { segX: 6, segY: 3, oval: 0.72 });
        const peytral = markNamedPart(makeMesh('boar_chest_peytral', peytralGeo, matSteel));
        peytral.position.set(0, sChest.cy - 0.02 * S, L.halfL * 0.86);
        peytral.rotation.x = 0.24;
        bodyPivot.add(peytral);
        peytralGeo.dispose();

        const bossGeo = makeLatheProfile([
            [0, -0.016 * S], [L.rBoss, -0.014 * S], [L.rBoss * 0.96, 0.014 * S], [L.rBoss * 0.86, 0.022 * S], [0, 0.024 * S]
        ], lodSeg(14, 10));
        const chestBoss = markNamedPart(makeMesh('boar_chest_boss', bossGeo, matBrass));
        chestBoss.position.set(0, sChest.cy - 0.01 * S, L.halfL * 0.91);
        chestBoss.rotation.x = Math.PI * 0.5 + 0.22;
        bodyPivot.add(chestBoss);
        bossGeo.dispose();

        mountSurfaceDecal('boar_chest_heraldry', chestBoss, matCrestDecal, [L.rBoss * 1.56, L.rBoss * 1.56], {
            face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, conformToSurface: 'auto'
        });

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const shFrame = torsoSpec.evalSurfaceFrameAt(L.frontZ * 0.78, sgn * 1.18, 0.014 * S);
            const shPlateGeo = makeCurvedPatch(0.28 * S, 0.24 * S, 0.018 * S, 1.6 / S, 0.9 / S, { segX: 6, segY: 3, oval: 0.58 });
            const shPlate = makeMesh(`boar_shoulder_barding_${side}`, shPlateGeo, matSteel);
            shPlate.position.set(...shFrame.pos);
            shPlate.rotation.set(0, sgn * Math.PI * 0.5, -sgn * 0.22);
            bodyPivot.add(shPlate);
            shPlateGeo.dispose();

            const crFrame = torsoSpec.evalSurfaceFrameAt(L.rearZ * 0.84, sgn * 1.12, 0.014 * S);
            const crPlateGeo = makeCurvedPatch(0.26 * S, 0.22 * S, 0.018 * S, 1.6 / S, 0.9 / S, { segX: 6, segY: 3, oval: 0.62 });
            const crPlate = makeMesh(`boar_croup_barding_${side}`, crPlateGeo, matSteel);
            crPlate.position.set(...crFrame.pos);
            crPlate.rotation.set(0, sgn * Math.PI * 0.5, -sgn * 0.26);
            bodyPivot.add(crPlate);
            crPlateGeo.dispose();

            for (const [rIdx, rFrame] of [shFrame, crFrame].entries()) {
                const riv = makeMesh(`boar_barding_rivet_${side}_${rIdx}`, rivetGeo, matBrass);
                riv.position.set(rFrame.pos[0] + sgn * 0.022 * S, rFrame.pos[1] + 0.04 * S, rFrame.pos[2]);
                riv.rotation.z = -sgn * Math.PI * 0.5;
                bodyPivot.add(riv);
            }
        }
    }

    if (armorTier >= 3) {
        const spikeGeo = makeLatheProfile([
            [0, -0.012 * S], [0.024 * S, -0.010 * S], [0.016 * S, 0.035 * S], [0.005 * S, 0.088 * S], [0, 0.095 * S]
        ], 7);
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const pFrame = torsoSpec.evalSurfaceFrameAt(L.frontZ * 0.90, sgn * 0.96, 0.026 * S);
            const pldGeo = makeCurvedPatch(0.24 * S, 0.18 * S, 0.020 * S, 2.0 / S, 1.2 / S, { segX: 5, segY: 3, oval: 0.65 });
            const pld = markNamedPart(makeMesh(`boar_heavy_pauldron_${side}`, pldGeo, matBrass));
            pld.position.set(...pFrame.pos);
            pld.rotation.set(0.10, sgn * Math.PI * 0.46, -sgn * 0.36);
            bodyPivot.add(pld);
            pldGeo.dispose();

            const spike = makeMesh(`boar_pauldron_spike_${side}`, spikeGeo, matSteel);
            spike.position.set(pFrame.pos[0] + sgn * 0.024 * S, pFrame.pos[1] + 0.024 * S, pFrame.pos[2] + 0.02 * S);
            spike.rotation.set(0.25, 0, -sgn * 1.15);
            bodyPivot.add(spike);

            const runeNodeGeo = makeRoundedBox(0.028 * S, 0.048 * S, 0.048 * S, 0.008 * S, 1, 2.4);
            const runeNode = makeMesh(`boar_flank_rune_${side}`, runeNodeGeo, matRune);
            const rFrame = torsoSpec.evalSurfaceFrameAt(L.rearZ * 0.84, sgn * 1.12, 0.028 * S);
            runeNode.position.set(...rFrame.pos);
            bodyPivot.add(runeNode);
            runeNodeGeo.dispose();
        }
        spikeGeo.dispose();

        const rumpPt = torsoSpec.evalSurfaceAt(L.rearZ * 1.18, 0, 0.022 * S);
        const shieldGeo = makeLatheProfile([
            [0, -0.018 * S], [0.15 * S, -0.015 * S], [0.16 * S, 0.012 * S], [0.12 * S, 0.028 * S], [0, 0.036 * S]
        ], lodSeg(14, 10));
        const backShield = markNamedPart(makeMesh('boar_rear_buckler', shieldGeo, matSteel));
        backShield.position.set(-0.04 * S, rumpPt[1] + 0.02 * S, rumpPt[2] + 0.02 * S);
        backShield.rotation.set(-0.62, -0.18, 0.22);
        bodyPivot.add(backShield);
        shieldGeo.dispose();
    }
    rivetGeo.dispose();

    const seatPt = torsoSpec.evalSurfaceAt(L.saddleZ, 0, armorTier >= 1 ? 0.046 * S : 0.018 * S);
    addSocket('rider_seat', bodyPivot, seatPt, [0, 0, 0], { accepts: ['character_rider'] });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const stPivot = mountPivotAtLocal(`stirrup_${side}_pivot`, bodyPivot, [sgn * (sMid.rx + 0.022 * S), sMid.cy + 0.04 * S, L.saddleZ + 0.05 * S], {
            role: 'stirrup_swing', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-25, 35], z: [-15, 25] }
        });
        if (armorTier >= 1) {
            const strapGeo = makeRoundedBox(0.016 * S, 0.24 * S, 0.032 * S, 0.005 * S, 1, 2.4);
            const strap = makeMesh(`stirrup_strap_${side}`, strapGeo, matLeather);
            strap.position.set(0, -0.12 * S, 0);
            stPivot.add(strap);
            strapGeo.dispose();

            const ironGeo = makeRoundedBox(0.034 * S, 0.11 * S, 0.095 * S, 0.012 * S, 1, 2.4);
            const iron = makeMesh(`stirrup_iron_${side}`, ironGeo, matSteel);
            iron.position.set(0, -0.26 * S, 0);
            stPivot.add(iron);
            ironGeo.dispose();
        }
        addSocket(`stirrup_${side}`, stPivot, [0, -0.30 * S, 0], [0, 0, 0], { accepts: ['character_foot_ik'] });

        const bridlePt = evalCreatureHeadPoint(headSpec, 0.72, sgn * 88, 0.018 * S);
        if (armorTier >= 1) {
            const ringGeo = makeLatheProfile([
                [0, -0.008 * S], [0.022 * S, -0.008 * S], [0.024 * S, 0], [0.022 * S, 0.008 * S], [0, 0.008 * S]
            ], 8);
            const ring = makeMesh(`boar_bridle_ring_${side}`, ringGeo, matBrass);
            ring.position.set(...bridlePt);
            ring.rotation.z = Math.PI * 0.5;
            headOffset.add(ring);
            ringGeo.dispose();
        }
        addSocket(`bridle_${side}`, headOffset, bridlePt, [0, 0, 0], { accepts: ['reins_anchor'] });

        const bagPt = torsoSpec.evalSurfaceAt(L.saddleZ - 0.22 * S, sgn * 1.15, 0.036 * S);
        addSocket(`saddlebag_${side}`, bodyPivot, bagPt, [0, sgn * Math.PI * 0.5, 0], { accepts: ['backpack', 'prop_small'] });
    }

    const headTopPt = evalCreatureHeadPoint(headSpec, 0.25, 0, 0.04 * S);
    addSocket('head_top', headOffset, headTopPt, [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    const mouthParent = (faceRes && faceRes.jawPivot) ? faceRes.jawPivot : headOffset;
    const mouthPos = (faceRes && faceRes.jawMouthAnchorLocal) ? faceRes.jawMouthAnchorLocal : [0, -0.05 * S, L.headLen * 0.80];
    addSocket('mouth_fx', mouthParent, mouthPos, [0, 0, 0], { accepts: ['vfx_breath'] });

    addAutoCollider(torsoMesh, { name: 'col_boar_torso', type: 'capsule', parentNode: bodyPivot, layer: 'creature', axis: 'z' });
    addAutoCollider(headMesh, { name: 'col_boar_head', type: 'sphere', parentNode: headPivot, layer: 'creature' });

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
            stirrupDropY: Number((0.30 * S).toFixed(4))
        }
    });
}