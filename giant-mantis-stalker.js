// Asset: giant_mantis_stalker | Pack: insects_micro | OpenPoly3D V1.0 Recipe
// Archetype: creature_mount (quadruped_creature) | Giant Mantis Stalker with Folded Scythes
// Primary: segmented arthropod torso + upright prothorax + triangular head + 4 digitigrade legs + articulated folded raptorial scythes

export const meta = {
    id: 'giant_mantis_stalker',
    name: 'Giant Mantis Stalker',
    pack: 'insects_micro',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'floor',
        clearanceRadius: 1.15,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['predator_creature', 'articulated_scythes', 'equippable_sockets'],
    sceneTags: ['mantis', 'insect', 'stalker', 'predator', 'arthropod', 'scythe', 'boss'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'jade_canopy', options: ['jade_canopy', 'orchid_blossom', 'obsidian_venom'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 1.38, min: 1.18, max: 1.58, step: 0.05 },
        scytheFold: { type: 'number', group: 'structure', default: 0.78, min: 0.15, max: 1.0, step: 0.05 },
        carapaceTier: { type: 'number', group: 'structure', default: 2, min: 0, max: 3, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.82, max: 1.22, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Jade Canopy Stalker',
            values: { colorway: 'jade_canopy', accentColor: '', bodyLength: 1.38, scytheFold: 0.78, carapaceTier: 2, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Juvenile Nymph',
            values: { colorway: 'jade_canopy', accentColor: '', bodyLength: 1.18, scytheFold: 0.92, carapaceTier: 0, nightMode: false, scale: 0.82 }
        },
        grand_max: {
            label: 'Apex Queen Mantis',
            values: { colorway: 'orchid_blossom', accentColor: '', bodyLength: 1.58, scytheFold: 0.65, carapaceTier: 3, nightMode: false, scale: 1.20 }
        },
        night_or_state: {
            label: 'Bioluminescent Stalker',
            values: { colorway: 'obsidian_venom', accentColor: '#00E5FF', bodyLength: 1.42, scytheFold: 0.82, carapaceTier: 2, nightMode: true, scale: 1.02 }
        },
        alt_silhouette: {
            label: 'Strike-Ready Ambush',
            values: { colorway: 'orchid_blossom', accentColor: '#FF9E2C', bodyLength: 1.44, scytheFold: 0.22, carapaceTier: 1, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['giant_rhinoceros_beetle', 'orchid_mantis_nymph', 'forest_canopy_branch', 'venom_spore_pod'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset, mountPivotAtLocal, makeOffsetGroup,
        createCreatureTorsoSpec, makeCreatureHeadLoft, evalCreatureHeadPoint, buildCreatureFacialFeatures,
        buildCreatureNeck, buildCreatureTail, makeConformedHeadArmor, makeConformedLimbCuff,
        makeSkinnedLimb, makeSculptedPawOrHoof, makeCurvedPatch, makeBeveledExtrude,
        makeTaperedTube, makeSmoothBlob, makeRoundedBox, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['jade_canopy', 'orchid_blossom', 'obsidian_venom'], 'jade_canopy');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 1.18, 1.58, 1.38);
    const scytheFold = clamp(options.scytheFold, 0.15, 1.0, 0.78);
    const carapaceTier = clampInt(options.carapaceTier, 0, 3, 2);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.82, 1.22, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, scytheFold, carapaceTier, nightMode, scale: S });

    const PALETTES = {
        jade_canopy: {
            chitin: '#3E8E41',
            ventral: '#A8D870',
            armor: '#23532B',
            blade: '#D9E4C5',
            dark: '#2A241E',
            eye: '#7AD957',
            wing: '#56A846',
            glow: '#C6FF00'
        },
        orchid_blossom: {
            chitin: '#E8C5D4',
            ventral: '#FFF2F7',
            armor: '#C45B84',
            blade: '#F7E3EC',
            dark: '#4A2B38',
            eye: '#E66796',
            wing: '#F2A2C0',
            glow: '#FF3B6B'
        },
        obsidian_venom: {
            chitin: '#262D38',
            ventral: '#4A5968',
            armor: '#181D24',
            blade: '#9FB4C7',
            dark: '#14171D',
            eye: '#2BD9FE',
            wing: '#324354',
            glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.jade_canopy;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        len: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.21 * S,
        chestRy: 0.23 * S,
        hipY: 0.84 * S,
        frontZ: bodyLength * 0.26 * S,
        rearZ: -bodyLength * 0.26 * S,
        seatZ: -0.04 * S,
        neckH: 0.62 * S,
        neckFwd: 0.34 * S,
        headLen: 0.34 * S,
        craniumW: 0.27 * S,
        craniumH: 0.22 * S,
        coxaLen: 0.34 * S,
        femurLen: 0.44 * S,
        tibiaLen: 0.42 * S,
        rEye: 0.068 * S
    });

    const matChitin = makeMat('mat_mantis_chitin', 'primary_surface', {
        color: pal.chitin, roughness: 0.38, metalness: 0.08, clearcoat: 0.32, clearcoatRoughness: 0.28,
        microKind: 'scales', aoMode: 'warm'
    });
    const matVentral = makeMat('mat_mantis_ventral', 'organic_skin', {
        color: pal.ventral, roughness: 0.56, metalness: 0.02, microKind: 'hide_wrinkle', aoMode: 'warm'
    });
    const matArmor = makeMat('mat_mantis_armor', 'secondary_trim', {
        color: pal.armor, roughness: 0.32, metalness: 0.16, microKind: 'horn_bone'
    });
    const matBlade = makeMat('mat_mantis_blade', 'metal_hardware', {
        color: pal.blade, roughness: 0.24, metalness: 0.54, hdrMetalness: 0.86, microKind: 'horn_bone'
    });
    const matDark = makeMat('mat_mantis_dark', 'stone_mineral', {
        color: pal.dark, roughness: 0.78, metalness: 0.04
    });
    const matWing = makeMat('mat_mantis_wing', 'cloth_accent', {
        color: pal.wing, roughness: 0.42, metalness: 0.10, microKind: 'cloth_fold'
    });
    const matEye = makeMat('mat_mantis_eye', 'glass_clear', {
        color: pal.eye, roughness: 0.10, metalness: 0.18, clearcoat: 0.85, clearcoatRoughness: 0.10
    });
    const matGlow = makeMat('mat_mantis_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matEyespotDecal = makeCanvasDecal('mat_mantis_eyespot', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5, rad = w * 0.44;
        const grd = ctx.createRadialGradient(cx, cy, rad * 0.12, cx, cy, rad);
        grd.addColorStop(0, '#14171D');
        grd.addColorStop(0.45, pal.armor);
        grd.addColorStop(0.75, glowHex);
        grd.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = grd;
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.blade;
        ctx.lineWidth = w * 0.04;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.68, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#FFF6E5';
        ctx.beginPath();
        ctx.arc(cx - rad * 0.18, cy - rad * 0.18, rad * 0.12, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 256, clipCircle: true, roughness: 0.34, metalness: 0.08,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.10,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.jade_canopy;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_mantis_chitin) matByName.mat_mantis_chitin.color.set(p.chitin);
        if (matByName.mat_mantis_ventral) matByName.mat_mantis_ventral.color.set(p.ventral);
        if (matByName.mat_mantis_armor) matByName.mat_mantis_armor.color.set(p.armor);
        if (matByName.mat_mantis_blade) matByName.mat_mantis_blade.color.set(p.blade);
        if (matByName.mat_mantis_dark) matByName.mat_mantis_dark.color.set(p.dark);
        if (matByName.mat_mantis_wing) matByName.mat_mantis_wing.color.set(p.wing);
        if (matByName.mat_mantis_eye) matByName.mat_mantis_eye.color.set(p.eye);
        if (matByName.mat_mantis_glow) {
            matByName.mat_mantis_glow.color.set(g);
            setDayEmissive(matByName.mat_mantis_glow, g, 0.18);
            setNightEmissive(matByName.mat_mantis_glow, g, 1.45);
        }
        if (matByName.mat_mantis_eyespot) {
            setDayEmissive(matByName.mat_mantis_eyespot, g, 0.10);
            setNightEmissive(matByName.mat_mantis_eyespot, g, 0.85);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-22, 22], y: [-35, 35], z: [-18, 18] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.76, 1.16, 0.055 * S, {
        proportionMode: 'heroic_steed',
        dorsalRidge: 0.08,
        sternalKeel: 0.09,
        bellyFlat: 0.14,
        muscleProfile: { pectoralBulge: 0.14, ribFluting: 0.10, flankTuck: 0.18, haunchFlare: 0.22 }
    });
    const torsoMesh = markNamedPart(makeMesh('mantis_abdomen_thorax', torsoSpec.makeTorsoGeo({ tubularSeg: 22, radialSeg: 16 }), matChitin));
    bodyPivot.add(torsoMesh);

    const sFront = torsoSpec.evalAtZ(L.frontZ);
    const sMid = torsoSpec.evalAtZ(L.seatZ);
    const sRear = torsoSpec.evalAtZ(L.rearZ);

    // Segmented dorsal tergite carapace plates (keep rider seat zone clear of tall spikes)
    const tergiteZs = [-0.68, -0.46, -0.24, 0.18, 0.42];
    for (const [idx, frac] of tergiteZs.entries()) {
        const zt = frac * L.halfL;
        const sl = torsoSpec.evalAtZ(zt);
        const fr = torsoSpec.evalSurfaceFrameAt(zt, 0, 0.008 * S + (idx % 2) * 0.003 * S);
        const plateW = sl.rx * 1.56;
        const plateH = 0.17 * S;
        const plateGeo = makeCurvedPatch(plateW, plateH, 0.016 * S, 1.45 / S, 0.45 / S, { segX: 6, segY: 3, oval: 0.35 });
        const plate = makeMesh(`mantis_tergite_${idx + 1}`, plateGeo, idx % 2 === 0 ? matArmor : matChitin);
        plate.position.set(...fr.pos);
        plate.rotation.set(-Math.PI * 0.5 + fr.rotLongitudinal[0], 0, 0);
        bodyPivot.add(plate);
    }

    // Countershaded ventral sternite scutes
    const sterniteZs = [-0.56, -0.26, 0.06, 0.34];
    for (const [idx, frac] of sterniteZs.entries()) {
        const zs = frac * L.halfL;
        const sl = torsoSpec.evalAtZ(zs);
        const fr = torsoSpec.evalSurfaceFrameAt(zs, Math.PI, 0.006 * S);
        const scuteGeo = makeCurvedPatch(sl.rx * 1.24, 0.16 * S, 0.012 * S, 1.35 / S, 0.25 / S, { segX: 6, segY: 3, oval: 0.4 });
        const scute = makeMesh(`mantis_sternite_${idx + 1}`, scuteGeo, matVentral);
        scute.position.set(...fr.pos);
        scute.rotation.set(Math.PI * 0.5 - fr.rotLongitudinal[0], 0, 0);
        bodyPivot.add(scute);
    }

    // Hero asymmetric right-flank battle scar & luminous venom sac accent
    const scarFrame = torsoSpec.evalSurfaceFrameAt(-0.34 * L.halfL, -Math.PI * 0.42, 0.006 * S);
    const scarPlate = makeMesh('mantis_flank_scar_r', makeRoundedBox(0.022 * S, 0.095 * S, 0.16 * S, 0.008 * S, 1, 2.4), matDark);
    scarPlate.position.set(...scarFrame.pos);
    scarPlate.rotation.set(0.18, -0.14, 0.26);
    bodyPivot.add(scarPlate);

    const venomNode = makeMesh('mantis_venom_gland_r', makeSmoothBlob(0.032 * S, { wSeg: 8, hSeg: 6, scaleX: 0.72, scaleY: 0.9, scaleZ: 1.45, seed: 19 }), matGlow);
    venomNode.position.set(scarFrame.pos[0] - 0.008 * S, scarFrame.pos[1] + 0.015 * S, scarFrame.pos[2] + 0.02 * S);
    bodyPivot.add(venomNode);

    // Folded dorsal leaf wingcases (tegmina)
    if (carapaceTier >= 1) {
        const wingLen = L.len * 0.62;
        const wingW = 0.19 * S;
        const wingPts = [
            [0, 0],
            [wingLen * 0.18, wingW * 0.52],
            [wingLen * 0.58, wingW * 0.62],
            [wingLen * 0.90, wingW * 0.34],
            [wingLen, 0],
            [wingLen * 0.85, -wingW * 0.24],
            [wingLen * 0.36, -wingW * 0.34],
            [wingLen * 0.08, -wingW * 0.18]
        ];
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const wingAnchor = torsoSpec.evalSurfaceAt(L.halfL * 0.28, sgn * 0.38, 0.012 * S);
            const wingPivot = markNamedPart(mountPivotAtLocal(`wing_${side}_pivot`, bodyPivot, wingAnchor, {
                role: 'wing_fold', order: 'YXZ', axes: ['x', 'y', 'z'],
                limitsDeg: { x: [-25, 10], y: sgn > 0 ? [-45, 5] : [-5, 45], z: sgn > 0 ? [-10, 40] : [-40, 10] }
            }));
            const fanSpread = carapaceTier >= 3 ? 0.22 : 0.10;
            const wingOffset = makeOffsetGroup(wingPivot, `wing_${side}_offset`, {
                rot: [0.06, Math.PI + sgn * fanSpread, sgn * 0.18],
                pos: [0, 0, 0]
            });
            const wingGeo = makeBeveledExtrude(wingPts, 0.014 * S, 0.005 * S, { axis: 'y', cornerRadius: 0.02 * S, bevelSegments: 2 });
            const wingMesh = markNamedPart(makeMesh(`mantis_tegmina_${side}`, wingGeo, matWing));
            wingMesh.rotation.set(0, -Math.PI * 0.5, 0);
            wingOffset.add(wingMesh);

            // Dorsal chitinous wing-keel rib
            const ribGeo = makeTaperedTube(
                [[0, 0.008 * S, 0], [sgn * 0.02 * S, 0.014 * S, wingLen * 0.45], [0, 0.006 * S, wingLen * 0.88]],
                [0.012 * S, 0.009 * S, 0.004 * S], 10, 6
            );
            wingOffset.add(makeMesh(`mantis_wing_rib_${side}`, ribGeo, matArmor));

            if (carapaceTier >= 2) {
                mountSurfaceDecal(`mantis_eyespot_${side}`, wingMesh, matEyespotDecal, [0.11 * S, 0.11 * S], {
                    face: '+y', shape: 'circle', surfaceOffset: 0.005, offsetUV: [0, -wingLen * 0.04], parent: wingOffset
                });
            }
        }
    }

    // Upturned segmented abdomen tip & twin cerci
    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matChitin, {
        scale: S,
        style: 'terrestrial',
        name: 'mantis_abdomen_tip',
        zAttach: -L.halfL * 0.80,
        points: [
            [0, 0, 0],
            [0, 0.05 * S, -0.18 * S],
            [0, 0.16 * S, -0.34 * S],
            [0, 0.28 * S, -0.42 * S]
        ],
        radii: [0.12 * S, 0.095 * S, 0.056 * S, 0.022 * S],
        boneCount: 3,
        bonePrefix: 'tail'
    });
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'abdomen_flex', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-25, 30], y: [-28, 28] } });
    }
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const cercusGeo = makeTaperedTube(
            [[sgn * 0.012 * S, 0, 0], [sgn * 0.045 * S, 0.04 * S, -0.07 * S], [sgn * 0.068 * S, 0.09 * S, -0.14 * S]],
            [0.012 * S, 0.008 * S, 0.003 * S], 8, 6
        );
        tailRes.tipBone.add(makeMesh(`mantis_cercus_${side}`, cercusGeo, matArmor));
    }

    // Elongated upright mantis prothorax (neck)
    const headSpec = {
        headProfile: 'arthropod_insect',
        headLen: L.headLen,
        craniumW: L.craniumW,
        craniumH: L.craniumH,
        snoutW: 0.075 * S,
        snoutH: 0.085 * S,
        snoutDrop: 0.072 * S,
        browRidge: 0.06,
        cheekboneFlare: 0.28
    };
    const neckRes = buildCreatureNeck(torsoSpec, bodyPivot, matChitin, {
        scale: S,
        name: 'mantis_prothorax',
        zNeck: L.halfL * 0.80,
        neckH: L.neckH,
        neckFwd: L.neckFwd,
        rBase: 0.115 * S,
        rMid: 0.092 * S,
        rTip: 0.068 * S,
        craniumW: headSpec.craniumW,
        craniumH: headSpec.craniumH,
        boneCount: 3
    });

    // Dorsal pronotum keel ridges & ventral sternum plates along prothorax
    for (const [idx, u] of [0.24, 0.50, 0.74].entries()) {
        const dInfo = neckRes.evalNeckAt(u, 0.008 * S);
        const crestH = (0.042 + (carapaceTier >= 2 ? 0.022 : 0)) * S;
        const crest = makeMesh(`mantis_pronotum_crest_${idx + 1}`, makeRoundedBox(0.028 * S, crestH, 0.11 * S, 0.008 * S, 1, 2.3), matArmor);
        crest.position.set(...dInfo.localPos);
        crest.rotation.set(0.55, 0, 0);
        dInfo.bone.add(crest);

        const vInfo = neckRes.evalNeckSurfaceAt(u, Math.PI, 0.004 * S);
        const vPlate = makeMesh(`mantis_prothorax_ventral_${idx + 1}`, makeRoundedBox(0.072 * S, 0.018 * S, 0.10 * S, 0.006 * S, 1, 2.2), matVentral);
        vPlate.position.set(...vInfo.localPos);
        vPlate.rotation.set(vInfo.rotX, 0, 0);
        vInfo.bone.add(vPlate);
    }

    // Pronotum flared lateral collar shields (carapaceTier >= 2)
    if (carapaceTier >= 2) {
        const collarInfo = neckRes.evalNeckAt(0.64, -0.01 * S);
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const flangePts = [
                [0, 0],
                [0.09 * S, 0.05 * S],
                [0.14 * S, 0.01 * S],
                [0.11 * S, -0.09 * S],
                [0.03 * S, -0.14 * S],
                [0, -0.06 * S]
            ];
            const flangeGeo = makeBeveledExtrude(flangePts, 0.014 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.014 * S, bevelSegments: 2 });
            const flange = makeMesh(`mantis_pronotum_flange_${side}`, flangeGeo, matArmor);
            flange.position.set(collarInfo.localPos[0] + sgn * 0.055 * S, collarInfo.localPos[1], collarInfo.localPos[2]);
            flange.rotation.set(0.45, sgn > 0 ? -0.32 : Math.PI + 0.32, sgn * 0.18);
            collarInfo.bone.add(flange);
        }
    }

    // Triangular praying mantis head + giant lateral compound eyes + mandibles + antennae
    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckRes.tipBone, [0, 0, 0], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-40, 45], y: [-75, 75], z: [-35, 35] }
    }));
    const headOffset = makeBoneOffset(headPivot, 'head_pose_offset', [0.42, 0, 0], [0, 0, 0], { isPreview: false });
    const headMesh = markNamedPart(makeMesh('mantis_head', makeCreatureHeadLoft(headSpec), matChitin));
    headOffset.add(headMesh);

    const faceRes = buildCreatureFacialFeatures(headSpec, headMesh, headPivot, {
        skin: matChitin, trim: matArmor, horn: matBlade, trimDark: matDark
    }, {
        faceHost: headOffset, archetypeRole: 'arthropod_insect', skipEyes: true, skipNose: true, hasArticulatedJaw: true
    });
    const jawHost = (faceRes && faceRes.jawHost) || headOffset;

    // Giant bulbous compound eyes on upper triangular skull corners
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const eyePt = evalCreatureHeadPoint(headSpec, 0.34, sgn * 66, -L.rEye * 0.14);
        const eyeDome = markNamedPart(makeMesh(
            `mantis_compound_eye_${side}`,
            makeSmoothBlob(L.rEye, { wSeg: 12, hSeg: 10, scaleX: 1.12, scaleY: 1.18, scaleZ: 0.96, seed: sgn > 0 ? 7 : 11 }),
            matEye
        ));
        eyeDome.position.set(...eyePt);
        headOffset.add(eyeDome);

        // Iconic mantis pseudopupil + glowing ocular iris ring
        const pupil = makeMesh(`mantis_pseudopupil_${side}`, makeSmoothBlob(L.rEye * 0.32, { wSeg: 8, hSeg: 6, scaleZ: 0.5 }), matDark);
        pupil.position.set(eyePt[0] + sgn * L.rEye * 0.36, eyePt[1] + L.rEye * 0.06, eyePt[2] + L.rEye * 0.72);
        headOffset.add(pupil);

        const eyeRing = makeMesh(`mantis_eye_ring_${side}`, makeSmoothBlob(L.rEye * 0.44, { wSeg: 8, hSeg: 6, scaleZ: 0.35 }), matGlow);
        eyeRing.position.set(eyePt[0] + sgn * L.rEye * 0.30, eyePt[1] + L.rEye * 0.05, eyePt[2] + L.rEye * 0.64);
        headOffset.add(eyeRing);
    }

    // Three luminous forehead ocelli between the eyes
    const ocelliPts = [
        evalCreatureHeadPoint(headSpec, 0.46, 0, 0.008 * S),
        evalCreatureHeadPoint(headSpec, 0.40, 22, 0.008 * S),
        evalCreatureHeadPoint(headSpec, 0.40, -22, 0.008 * S)
    ];
    for (const [idx, pt] of ocelliPts.entries()) {
        const ocellus = makeMesh(`mantis_ocellus_${idx + 1}`, makeSmoothBlob(0.013 * S, { wSeg: 6, hSeg: 5 }), matGlow);
        ocellus.position.set(...pt);
        headOffset.add(ocellus);
    }

    // Paired serrated mandibles
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const mandGeo = makeTaperedTube(
            [[sgn * 0.036 * S, -0.025 * S, L.headLen * 0.56], [sgn * 0.044 * S, -0.065 * S, L.headLen * 0.72], [sgn * 0.012 * S, -0.088 * S, L.headLen * 0.80]],
            [0.018 * S, 0.014 * S, 0.005 * S], 8, 6
        );
        jawHost.add(makeMesh(`mantis_mandible_${side}`, mandGeo, matBlade));
    }

    // Sweeping whip antennae (subtle asymmetric bend)
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const antBase = evalCreatureHeadPoint(headSpec, 0.36, sgn * 24, -0.006 * S);
        const antPivot = markNamedPart(makeBonePivot(`antenna_${side}_pivot`, headOffset, antBase, {
            role: 'antenna_sway', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
            limitsDeg: { x: [-35, 35], y: [-40, 40], z: [-25, 25] }
        }));
        const asymLift = sgn > 0 ? 0.04 * S : -0.02 * S;
        const antGeo = makeTaperedTube([
            [0, 0, 0],
            [sgn * 0.09 * S, 0.14 * S + asymLift, 0.14 * S],
            [sgn * 0.22 * S, 0.24 * S + asymLift, 0.22 * S],
            [sgn * 0.34 * S, 0.19 * S, 0.28 * S]
        ], [0.012 * S, 0.008 * S, 0.005 * S, 0.002 * S], 12, 6);
        antPivot.add(makeMesh(`mantis_antenna_${side}`, antGeo, matArmor));
    }

    // Regal crown crest armor & horn (carapaceTier >= 3)
    if (carapaceTier >= 3) {
        headOffset.add(makeMesh('mantis_crown_plate', makeConformedHeadArmor(headSpec, {
            tStart: 0.14, tEnd: 0.56, clearance: 0.010 * S, spanAngleDeg: 58, crestHeight: 0.024 * S
        }), matArmor));
        const hornBase = evalCreatureHeadPoint(headSpec, 0.28, 0, 0.004 * S);
        const crownHorn = makeMesh('mantis_crown_horn', makeTaperedTube([
            [0, 0, 0], [0, 0.09 * S, 0.02 * S], [0, 0.18 * S, -0.03 * S]
        ], [0.022 * S, 0.014 * S, 0.004 * S], 8, 6), matBlade);
        crownHorn.position.set(...hornBase);
        headOffset.add(crownHorn);
    }

    // Signature Articulated Folded Raptorial Scythes (3-joint praying mantis forelimbs)
    const scytheAnchorL = neckRes.evalNeckSurfaceAt(0.72, Math.PI, -0.012 * S);
    const scytheBladeHosts = {};

    // Sculpted sickle blade profile in 2D (u -> +Z, v -> +Y with axis: 'x')
    const bladeLen = L.tibiaLen;
    const bladePts = [
        [0, 0.022 * S],
        [bladeLen * 0.24, 0.044 * S],
        [bladeLen * 0.58, 0.036 * S],
        [bladeLen * 0.86, 0.002 * S],
        [bladeLen, -0.056 * S],
        [bladeLen * 0.84, -0.026 * S],
        [bladeLen * 0.52, -0.004 * S],
        [bladeLen * 0.18, -0.012 * S],
        [0, -0.018 * S]
    ];

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const coxaMount = [
            scytheAnchorL.localPos[0] + sgn * 0.078 * S,
            scytheAnchorL.localPos[1],
            scytheAnchorL.localPos[2] + 0.018 * S
        ];
        const coxaPivot = markNamedPart(makeBonePivot(`scythe_coxa_${side}_pivot`, scytheAnchorL.bone, coxaMount, {
            role: 'scythe_shoulder', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
            limitsDeg: { x: [-65, 45], y: [-35, 35], z: sgn > 0 ? [-15, 55] : [-55, 15] }
        }));

        // Folded praying stance vs extended striking stance sunk into offset groups (zeroed pivots!)
        const coxaPitch = 0.24 + scytheFold * 0.42;
        const coxaYaw = sgn * (0.14 - scytheFold * 0.08);
        const coxaRoll = sgn * (0.18 + scytheFold * 0.06);
        const coxaOffset = makeBoneOffset(coxaPivot, `scythe_coxa_${side}_offset`, [coxaPitch, coxaYaw, coxaRoll], [0, 0, 0], { isPreview: true });

        const coxaBall = makeMesh(`scythe_shoulder_joint_${side}`, makeSmoothBlob(0.042 * S, { wSeg: 8, hSeg: 6 }), matDark);
        coxaOffset.add(coxaBall);

        const coxaGeo = makeTaperedTube(
            [[0, 0, 0], [sgn * 0.018 * S, -L.coxaLen * 0.50, 0.04 * S], [0, -L.coxaLen, 0.06 * S]],
            [0.040 * S, 0.036 * S, 0.030 * S], 10, 8, { profile: 'd_trim', aspect: 1.2 }
        );
        coxaOffset.add(markNamedPart(makeMesh(`scythe_coxa_${side}`, coxaGeo, matChitin)));

        // Femur (raptorial upper scythe arm)
        const femurPivot = markNamedPart(makeBonePivot(`scythe_femur_${side}_pivot`, coxaOffset, [0, -L.coxaLen, 0.06 * S], {
            role: 'scythe_elbow', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-125, 35], z: [-20, 20] }
        }));
        const femurPitch = -0.35 - scytheFold * 1.48;
        const femurOffset = makeBoneOffset(femurPivot, `scythe_femur_${side}_offset`, [femurPitch, 0, sgn * -0.08], [0, 0, 0], { isPreview: true });

        const elbowBall = makeMesh(`scythe_elbow_joint_${side}`, makeSmoothBlob(0.034 * S, { wSeg: 8, hSeg: 6 }), matDark);
        femurOffset.add(elbowBall);

        const femurGeo = makeTaperedTube(
            [[0, 0, 0], [0, -0.025 * S, L.femurLen * 0.48], [0, 0.015 * S, L.femurLen]],
            [0.038 * S, 0.062 * S, 0.034 * S], 12, 8, { profile: 'd_trim', aspect: 1.45, normalHint: [0, 1, 0] }
        );
        femurOffset.add(markNamedPart(makeMesh(`scythe_femur_${side}`, femurGeo, matChitin)));

        // Dorsal armored femur crest & ventral gripping spines
        if (carapaceTier >= 1) {
            const crestGeo = makeRoundedBox(0.020 * S, 0.048 * S, L.femurLen * 0.72, 0.008 * S, 1, 2.4);
            const femurCrest = makeMesh(`scythe_femur_crest_${side}`, crestGeo, matArmor);
            femurCrest.position.set(sgn * 0.014 * S, 0.042 * S, L.femurLen * 0.48);
            femurOffset.add(femurCrest);
        }
        const spineCount = carapaceTier >= 2 ? 4 : 2;
        for (let i = 0; i < spineCount; i++) {
            const zSp = L.femurLen * (0.28 + i * 0.16);
            const spLen = (0.048 + (i % 2) * 0.016) * S;
            const spGeo = makeTaperedTube([[0, 0, 0], [0, -spLen, 0.012 * S]], [0.009 * S, 0.002 * S], 5, 5);
            const sp = makeMesh(`scythe_femur_spine_${side}_${i + 1}`, spGeo, matBlade);
            sp.position.set(0, -0.036 * S, zSp);
            femurOffset.add(sp);
        }

        // Tibia (folded razor scythe blade)
        const tibiaPivot = markNamedPart(makeBonePivot(`scythe_blade_${side}_pivot`, femurOffset, [0, 0.015 * S, L.femurLen], {
            role: 'scythe_blade', kind: 'skinned_bone', order: 'XYZ', axes: ['x'],
            limitsDeg: { x: [-15, 145] }
        }));
        const bladeFoldAngle = 0.28 + scytheFold * 2.15;
        const tibiaOffset = makeBoneOffset(tibiaPivot, `scythe_blade_${side}_offset`, [bladeFoldAngle, 0, 0], [0, 0, 0], { isPreview: true });
        scytheBladeHosts[side] = tibiaOffset;

        const wristBall = makeMesh(`scythe_wrist_joint_${side}`, makeSmoothBlob(0.026 * S, { wSeg: 8, hSeg: 6 }), matDark);
        tibiaOffset.add(wristBall);

        const bladeGeo = makeBeveledExtrude(bladePts, 0.018 * S, 0.006 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 });
        const bladeMesh = markNamedPart(makeMesh(`scythe_blade_${side}`, bladeGeo, matBlade));
        tibiaOffset.add(bladeMesh);

        // Luminous venom edge vein running along scythe spine
        const veinGeo = makeTaperedTube(
            [[sgn * 0.010 * S, 0.018 * S, bladeLen * 0.12], [sgn * 0.010 * S, 0.024 * S, bladeLen * 0.48], [sgn * 0.008 * S, 0.004 * S, bladeLen * 0.80]],
            [0.007 * S, 0.006 * S, 0.003 * S], 8, 5
        );
        tibiaOffset.add(makeMesh(`scythe_venom_vein_${side}`, veinGeo, matGlow));

        // Inner serrated scythe teeth
        const toothCount = carapaceTier >= 2 ? 4 : 2;
        for (let i = 0; i < toothCount; i++) {
            const zT = bladeLen * (0.20 + i * 0.16);
            const tGeo = makeTaperedTube([[0, 0, 0], [0, -0.032 * S, 0.014 * S]], [0.007 * S, 0.0018 * S], 4, 5);
            const tooth = makeMesh(`scythe_tooth_${side}_${i + 1}`, tGeo, matArmor);
            tooth.position.set(0, -0.008 * S, zT);
            tibiaOffset.add(tooth);
        }
    }

    // 4 Articulated Arthropod Walking Legs (Mid + Rear pairs following +X Rotation Sign Law)
    const deg = Math.PI / 180;
    const legLengths = {};
    for (const [prefix, isFront, zPos] of [['f', true, L.frontZ], ['r', false, L.rearZ]]) {
        const restX = isFront ? 12 : -20;
        const lowerX = isFront ? -18 : 42;
        const ankleX = isFront ? -6 : -22;
        const a1 = restX * deg;
        const a2 = (restX + lowerX) * deg;
        const a3 = (restX + lowerX + ankleX) * deg;
        const cosSum = Math.cos(a1) * 0.40 + Math.cos(a2) * 0.38 + Math.cos(a3) * 0.22;
        const sLeg = isFront ? sFront : sRear;
        const originY = sLeg.cy - sLeg.ry * 0.24;
        const totalDrop = (L.hipY + originY - 0.055 * S) / Math.max(0.6, cosSum);
        legLengths[prefix] = totalDrop;

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const splayZ = isFront ? sgn * 14 : sgn * 12;
            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, matChitin, {
                digitigrade: true,
                upperLen: totalDrop * 0.40,
                lowerLen: totalDrop * 0.38,
                tarsusLen: totalDrop * 0.22,
                rTop: 0.068 * S,
                rJoint: 0.044 * S,
                rEnd: 0.028 * S,
                chubbyFlare: 0.14,
                profile: 'anatomical_leg',
                isLeg: true,
                origin: [sgn * (sLeg.rx * 0.78), originY, zPos],
                restAngleXDeg: restX,
                restAngleZDeg: splayZ,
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

            // Armored chitin knee-guard & tibia cuff (carapaceTier >= 1)
            if (carapaceTier >= 1) {
                const cuffGeo = makeConformedLimbCuff(leg, {
                    segment: 'lower', yStartFrac: 0.05, yEndFrac: 0.36, clearance: 0.012 * S, flareTop: 0.014 * S, flareBot: 0.005 * S
                });
                leg.lowerAttachFrame.add(makeMesh(`leg_armor_${prefix}${side}`, cuffGeo, matArmor));
            }
            if (carapaceTier >= 3) {
                const lobe = makeMesh(`leg_lobe_${prefix}${side}`, makeRoundedBox(0.024 * S, 0.14 * S, 0.09 * S, 0.009 * S, 1, 2.3), matWing);
                lobe.position.set(sgn * 0.042 * S, -totalDrop * 0.22, 0.015 * S);
                lobe.rotation.set(0, 0, sgn * 0.22 + (rand() - 0.5) * 0.04);
                leg.upperAttachFrame.add(lobe);
            }

            const foot = makeSculptedPawOrHoof(`tarsus_${prefix}${side}`, 'reptile_talon', {
                primary: matArmor, claw: matBlade, pad: matDark
            }, { scale: S * 0.85 });
            foot.position.set(...leg.footLocalPos);
            foot.rotation.set(...leg.footWorldFlatRot);
            leg.ankleBone.add(foot);
        }
    }

    // Standard Sockets & Role-Specific Scythe VFX Sockets
    const seatPt = torsoSpec.evalSurfaceAt(L.seatZ, 0, 0.030 * S);
    addSocket('rider_seat', bodyPivot, seatPt, [0, 0, 0], { accepts: ['character_rider'] });
    addSocket('head_top', headOffset, [0, L.craniumH * 0.58, 0.02 * S], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', jawHost, [0, -0.06 * S, L.headLen * 0.84], [0, 0, 0], { accepts: ['vfx_breath'] });
    addSocket('scythe_fx_l', scytheBladeHosts.l, [0, 0, bladeLen * 0.72], [0, 0, 0], { accepts: ['vfx_trail'] });
    addSocket('scythe_fx_r', scytheBladeHosts.r, [0, 0, bladeLen * 0.72], [0, 0, 0], { accepts: ['vfx_trail'] });

    // Analytical Colliders
    addAutoCollider(torsoMesh, { name: 'col_mantis_body', type: 'capsule', parentNode: bodyPivot, layer: 'creature', axis: 'z' });
    addAutoCollider(headMesh, { name: 'col_mantis_head', type: 'sphere', parentNode: headOffset, layer: 'creature' });

    const avgLeg = ((legLengths.f || L.hipY) + (legLengths.r || L.hipY)) * 0.5;
    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {
            legLength: Number(avgLeg.toFixed(4)),
            frontLegLength: Number((legLengths.f || avgLeg).toFixed(4)),
            rearLegLength: Number((legLengths.r || avgLeg).toFixed(4)),
            hipHeight: Number(L.hipY.toFixed(4)),
            axleSpan: Number((L.frontZ - L.rearZ).toFixed(4)),
            scytheReach: Number((L.coxaLen + L.femurLen + L.tibiaLen).toFixed(4))
        }
    });
}