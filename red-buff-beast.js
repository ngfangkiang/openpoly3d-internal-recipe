// Asset: red_buff_beast | Pack: animal_wild | OpenPoly3D V1.0 Recipe
// Hulking crimson ember-buff quadruped guardian with 3-zone countershading, articulated jaw,
// asymmetric battle-scarred horns, magma crystal armor tiers, and zero-slip digitigrade rig.

export const meta = {
    id: 'red_buff_beast',
    name: 'Red Buff Beast',
    pack: 'animal_wild',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['wild_guardian', 'equippable_sockets'],
    sceneTags: ['beast', 'monster', 'crimson', 'ember', 'buff', 'guardian', 'quadruped', 'fantasy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crimson_ember', options: ['crimson_ember', 'volcanic_obsidian', 'inferno_gold'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 1.42, min: 1.24, max: 1.62, step: 0.06 },
        hornOrCrestScale: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.35, step: 0.1 },
        armorTier: { type: 'number', group: 'structure', default: 2, min: 0, max: 3, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Crimson Buff Guardian', values: { colorway: 'crimson_ember', accentColor: '', bodyLength: 1.42, hornOrCrestScale: 1.0, armorTier: 2, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Wild Ember Cub', values: { colorway: 'crimson_ember', accentColor: '', bodyLength: 1.24, hornOrCrestScale: 0.75, armorTier: 0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Elder Inferno Behemoth', values: { colorway: 'inferno_gold', accentColor: '#FF9E2C', bodyLength: 1.62, hornOrCrestScale: 1.35, armorTier: 3, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Magma Awakening', values: { colorway: 'volcanic_obsidian', accentColor: '#FF3B30', bodyLength: 1.46, hornOrCrestScale: 1.15, armorTier: 2, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Obsidian Ravager', values: { colorway: 'volcanic_obsidian', accentColor: '#FF9E2C', bodyLength: 1.50, hornOrCrestScale: 1.25, armorTier: 1, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['blue_sentinel_golem', 'ember_rune_shrine', 'obsidian_war_axe', 'volcanic_boulder_cluster'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset,
        createCreatureTorsoSpec, blendSeamNormals, evalCreatureHeadPoint,
        makeCreatureHeadLoft, buildCreatureFacialFeatures,
        buildCreatureNeck, buildCreatureTail,
        makeConformedHeadArmor, makeConformedLimbCuff, makeSkinnedLimb, makeSculptedPawOrHoof,
        makeRoundedBox, makeSmoothBlob, makeLatheProfile, makeTaperedTube, makeCurvedPatch,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crimson_ember', 'volcanic_obsidian', 'inferno_gold'], 'crimson_ember');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 1.24, 1.62, 1.42);
    const hornOrCrestScale = clamp(options.hornOrCrestScale, 0.75, 1.35, 1.0);
    const armorTier = clampInt(options.armorTier, 0, 3, 2);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, hornOrCrestScale, armorTier, nightMode, scale: S });

    const PALETTES = {
        crimson_ember: {
            hide: '#B82B2B',
            belly: '#D99B66',
            armor: '#3B282B',
            metal: '#C98A3C',
            horn: '#E6D5B8',
            gum: '#591822',
            ember: '#FF5A1F'
        },
        volcanic_obsidian: {
            hide: '#4E2328',
            belly: '#9E6B52',
            armor: '#26242B',
            metal: '#8A7B70',
            horn: '#C9BDA8',
            gum: '#45121B',
            ember: '#FF3B30'
        },
        inferno_gold: {
            hide: '#C93824',
            belly: '#E8BC7D',
            armor: '#4A2B1D',
            metal: '#E2A83B',
            horn: '#F2E5C9',
            gum: '#611D1E',
            ember: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.crimson_ember;
    const emberHex = resolveHex(accentColor, pal.ember);

    const L = strictLayout({
        S,
        len: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.36 * S,
        chestRy: 0.37 * S,
        hipY: 0.82 * S,
        frontZ: bodyLength * 0.31 * S,
        rearZ: -bodyLength * 0.31 * S,
        saddleZ: 0.02 * S,
        headLen: 0.50 * S,
        craniumW: 0.28 * S,
        craniumH: 0.27 * S,
        snoutW: 0.17 * S,
        snoutH: 0.15 * S,
        neckH: 0.30 * S,
        neckFwd: 0.34 * S,
        hornScale: hornOrCrestScale,
        armorTier
    });

    const matHide = makeMat('mat_beast_hide', 'organic_skin', {
        color: pal.hide, roughness: 0.48, metalness: 0.04, microKind: 'hide_wrinkle', aoMode: 'warm'
    });
    const matBelly = makeMat('mat_beast_belly', 'primary_surface', {
        color: pal.belly, roughness: 0.64, metalness: 0.02, microKind: 'scales', aoMode: 'warm'
    });
    const matArmor = makeMat('mat_beast_armor', 'stone_mineral', {
        color: pal.armor, roughness: 0.86, metalness: 0.04, microKind: 'bark', aoMode: 'warm'
    });
    const matMetal = makeMat('mat_beast_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matHorn = makeMat('mat_beast_horn', 'secondary_trim', {
        color: pal.horn, roughness: 0.46, metalness: 0.03, microKind: 'horn_bone'
    });
    const matGum = makeMat('mat_beast_gum', 'organic_skin', {
        color: pal.gum, roughness: 0.42, metalness: 0.02
    });
    const matEmber = makeMat('mat_beast_ember', 'emissive_core', {
        color: emberHex, roughness: 0.12, metalness: 0.10,
        emissive: emberHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: emberHex, dayEmissiveIntensity: 0.35,
        nightEmissive: emberHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const decalRuneMat = makeCanvasDecal('mat_beast_buff_rune', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.44;
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#2B181A';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.metal;
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.86, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = emberHex;
        ctx.lineWidth = w * 0.048;
        ctx.beginPath();
        ctx.moveTo(cx, cy - r * 0.62);
        ctx.lineTo(cx + r * 0.48, cy + r * 0.18);
        ctx.lineTo(cx, cy + r * 0.58);
        ctx.lineTo(cx - r * 0.48, cy + r * 0.18);
        ctx.closePath();
        ctx.stroke();
        ctx.fillStyle = emberHex;
        ctx.beginPath();
        ctx.arc(cx, cy - r * 0.04, r * 0.20, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 256, clipCircle: true, roughness: 0.24, metalness: 0.25,
        emissive: emberHex, emissiveIntensity: nightMode ? 1.15 : 0.28,
        dayEmissive: emberHex, dayEmissiveIntensity: 0.28,
        nightEmissive: emberHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crimson_ember;
        const eHex = rHex(applied.accentColor, p.ember);
        if (matByName.mat_beast_hide) matByName.mat_beast_hide.color.set(p.hide);
        if (matByName.mat_beast_belly) matByName.mat_beast_belly.color.set(p.belly);
        if (matByName.mat_beast_armor) matByName.mat_beast_armor.color.set(p.armor);
        if (matByName.mat_beast_metal) matByName.mat_beast_metal.color.set(p.metal);
        if (matByName.mat_beast_horn) matByName.mat_beast_horn.color.set(p.horn);
        if (matByName.mat_beast_gum) matByName.mat_beast_gum.color.set(p.gum);
        if (matByName.mat_beast_ember) {
            matByName.mat_beast_ember.color.set(eHex);
            setDayEmissive(matByName.mat_beast_ember, eHex, 0.35);
            setNightEmissive(matByName.mat_beast_ember, eHex, 1.45);
        }
        if (matByName.mat_beast_buff_rune) {
            setDayEmissive(matByName.mat_beast_buff_rune, eHex, 0.28);
            setNightEmissive(matByName.mat_beast_buff_rune, eHex, 1.15);
        }
    });

    const makeCrystalSpire = (name, rBase, height, mat) => {
        const raw = makeLatheProfile([
            [0, 0],
            [rBase * 0.85, 0],
            [rBase, height * 0.24],
            [rBase * 0.72, height * 0.68],
            [0, height]
        ], 6);
        const geo = bakeConvexEdgeHighlight(makeFaceted(raw), 0.14, 0.42);
        return makeMesh(name, geo, mat);
    };

    // 1. Root Body Pivot & Muscular 3-Zone Torso
    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-18, 18], y: [-30, 30], z: [-14, 14] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.80, 0.86, 0.055 * S, {
        proportionMode: 'heroic_steed',
        dorsalRidge: 0.08,
        sternalKeel: 0.14,
        bellyFlat: 0.14,
        muscleProfile: { pectoralBulge: 0.14, ribFluting: 0.04, flankTuck: 0.12, haunchFlare: 0.12 }
    });
    const torsoMesh = markNamedPart(makeMesh('beast_torso', torsoSpec.makeTorsoGeo(), matHide));
    bodyPivot.add(torsoMesh);

    // Static Sculpted Shoulder & Haunch Muscle Masses (seam-blended to torso)
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const sFront = torsoSpec.evalAtZ(L.frontZ * 0.92);
        const deltoid = makeMesh(`beast_deltoid_${side}`, makeSmoothBlob(0.185 * S, {
            wSeg: 10, hSeg: 8, amp: 0.06, freq: 2.2, scaleX: 0.82, scaleY: 1.12, scaleZ: 1.18, seed: side === 'l' ? 11 : 23
        }), matHide);
        deltoid.position.set(sgn * (sFront.rx * 0.76), sFront.cy + sFront.ry * 0.16, L.frontZ * 0.92);
        bodyPivot.add(deltoid);
        blendSeamNormals(deltoid, null, torsoMesh, null, 0.07 * S);

        const sRear = torsoSpec.evalAtZ(L.rearZ * 0.96);
        const haunch = makeMesh(`beast_haunch_${side}`, makeSmoothBlob(0.165 * S, {
            wSeg: 10, hSeg: 8, amp: 0.05, freq: 2.0, scaleX: 0.78, scaleY: 1.08, scaleZ: 1.15, seed: side === 'l' ? 37 : 49
        }), matHide);
        haunch.position.set(sgn * (sRear.rx * 0.72), sRear.cy + sRear.ry * 0.08, L.rearZ * 0.96);
        bodyPivot.add(haunch);
        blendSeamNormals(haunch, null, torsoMesh, null, 0.07 * S);
    }

    // Ventral Countershading Belly Scutes (strictly inside [-0.70*halfL, +0.70*halfL])
    const scuteFracs = [-0.60, -0.30, 0.0, 0.30, 0.58];
    for (let i = 0; i < scuteFracs.length; i++) {
        const zPos = L.halfL * scuteFracs[i];
        const sSlice = torsoSpec.evalAtZ(zPos);
        const scuteW = sSlice.rx * 1.16;
        const scuteH = L.len * 0.155;
        const scute = makeMesh(`beast_belly_scute_${i + 1}`, makeCurvedPatch(scuteW, scuteH, 0.022 * S, 1.35 / S, 0.25 / S, {
            segX: 6, segY: 3, oval: 0.35
        }), matBelly);
        scute.position.set(0, sSlice.botY + 0.012 * S, zPos);
        scute.rotation.x = Math.PI * 0.5;
        bodyPivot.add(scute);
    }

    // 2. Muscular Neck + Dorsal Ruff & Ventral Throat Scutes
    const headSpec = {
        headProfile: 'draconic',
        headLen: L.headLen,
        craniumW: L.craniumW,
        craniumH: L.craniumH,
        snoutW: L.snoutW,
        snoutH: L.snoutH,
        snoutDrop: 0.024 * S,
        browRidge: 0.14,
        cheekboneFlare: 0.12
    };
    const neckRes = buildCreatureNeck(torsoSpec, bodyPivot, matHide, {
        scale: S, name: 'beast_neck', zNeck: L.halfL * 0.80,
        neckH: L.neckH, neckFwd: L.neckFwd,
        rBase: 0.215 * S, rMid: 0.185 * S, rTip: 0.155 * S,
        craniumW: headSpec.craniumW, craniumH: headSpec.craniumH, boneCount: 3
    });

    for (const [idx, u] of [0.22, 0.48, 0.72].entries()) {
        const dorsalInfo = neckRes.evalNeckAt(u, -0.012 * S);
        const ruff = makeCrystalSpire(`beast_neck_spine_${idx + 1}`, (0.044 - idx * 0.006) * S * L.hornScale, (0.14 - idx * 0.016) * S * L.hornScale, idx === 1 ? matEmber : matArmor);
        ruff.position.set(...dorsalInfo.localPos);
        ruff.rotation.set(-0.42 + (rand() - 0.5) * 0.08, 0, (rand() - 0.5) * 0.08);
        dorsalInfo.bone.add(ruff);

        const throatInfo = neckRes.evalNeckSurfaceAt(u, Math.PI, 0.008 * S);
        const throatPlate = makeMesh(`beast_throat_scute_${idx + 1}`, makeRoundedBox(0.14 * S, 0.032 * S, 0.095 * S, 0.012 * S, 1, 2.4), matBelly);
        throatPlate.position.set(...throatInfo.localPos);
        throatPlate.rotation.x = throatInfo.rotX;
        throatInfo.bone.add(throatPlate);
    }

    // 3. Head, Articulated Jaw, Craniofacial Features & Asymmetric Horns
    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckRes.tipBone, [0, 0, 0], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-28, 32], y: [-42, 42], z: [-18, 18] }
    }));
    const headOffset = makeBoneOffset(headPivot, 'head_pitch_offset', [0.16, 0, 0], [0, 0, 0], { isPreview: false });
    const headMesh = markNamedPart(makeMesh('beast_head', makeCreatureHeadLoft(headSpec), matHide));
    headOffset.add(headMesh);

    const faceRes = buildCreatureFacialFeatures(headSpec, headMesh, headPivot, {
        skin: matHide, primary: matHide, trim: matBelly, horn: matHorn, trimDark: matArmor, gum: matGum, teeth: matHorn
    }, {
        faceHost: headOffset,
        archetypeRole: 'draconic',
        irisColor: emberHex,
        pupilShape: 'slit',
        browFierceness: 0.85,
        hasArticulatedJaw: true,
        fangPairs: 2
    });

    // Sweeping Bull/Behemoth Horns (Asymmetry: Left horn battle-chipped with bronze war-band)
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const isScarred = side === 'l';
        const hs = L.hornScale;
        const rootPt = evalCreatureHeadPoint(headSpec, 0.28, sgn * 50, -0.016 * S);
        const pts = isScarred
            ? [
                [rootPt[0], rootPt[1], rootPt[2]],
                [rootPt[0] + sgn * 0.11 * S * hs, rootPt[1] + 0.08 * S * hs, rootPt[2] + 0.05 * S * hs],
                [rootPt[0] + sgn * 0.16 * S * hs, rootPt[1] + 0.16 * S * hs, rootPt[2] + 0.14 * S * hs]
            ]
            : [
                [rootPt[0], rootPt[1], rootPt[2]],
                [rootPt[0] + sgn * 0.12 * S * hs, rootPt[1] + 0.08 * S * hs, rootPt[2] + 0.05 * S * hs],
                [rootPt[0] + sgn * 0.18 * S * hs, rootPt[1] + 0.17 * S * hs, rootPt[2] + 0.16 * S * hs],
                [rootPt[0] + sgn * 0.13 * S * hs, rootPt[1] + 0.25 * S * hs, rootPt[2] + 0.27 * S * hs]
            ];
        const radii = isScarred
            ? [0.052 * S * hs, 0.036 * S * hs, 0.024 * S * hs]
            : [0.052 * S * hs, 0.038 * S * hs, 0.024 * S * hs, 0.008 * S * hs];
        const hornMesh = markNamedPart(makeMesh(`beast_horn_${side}`, makeTaperedTube(pts, radii, 10, 8), matHorn));
        headOffset.add(hornMesh);

        if (isScarred) {
            const band = makeMesh('beast_horn_warband_l', makeLatheProfile([
                [0, -0.024 * S], [0.044 * S * hs, -0.024 * S], [0.048 * S * hs, 0], [0.044 * S * hs, 0.024 * S], [0, 0.024 * S]
            ], 10), matMetal);
            band.position.set(pts[1][0], pts[1][1], pts[1][2]);
            band.rotation.set(0.55, 0, -0.78);
            headOffset.add(band);
        }
    }

    // Brow Ember Crystal & Optional Conformed Head Armor
    if (L.armorTier >= 2) {
        const chamfron = markNamedPart(makeMesh('beast_head_armor', makeConformedHeadArmor(headSpec, {
            tStart: 0.14, tEnd: 0.72, clearance: 0.012 * S, thickness: 0.016 * S, crestHeight: 0.018 * S, spanAngleDeg: 70
        }), matArmor));
        headOffset.add(chamfron);
    }
    const browPt = evalCreatureHeadPoint(headSpec, 0.42, 0, (L.armorTier >= 2 ? 0.052 : 0.010) * S);
    const browCrystal = makeCrystalSpire('beast_brow_crystal', 0.026 * S * L.hornScale, 0.088 * S * L.hornScale, matEmber);
    browCrystal.position.set(browPt[0], browPt[1], browPt[2]);
    browCrystal.rotation.x = 0.52;
    headOffset.add(browCrystal);

    // 4. Muscular 3-Bone Digitigrade Legs + Clawed Paws + Conformed War Bracers
    const deg = Math.PI / 180;
    let frontLegLen = 0;
    let rearLegLen = 0;
    for (const [prefix, isFront, zPos] of [['f', true, L.frontZ], ['r', false, L.rearZ]]) {
        const restX = isFront ? 10 : -18;
        const lowerX = isFront ? -14 : 40;
        const ankleX = isFront ? -4 : -22;
        const a1 = restX * deg;
        const a2 = (restX + lowerX) * deg;
        const a3 = (restX + lowerX + ankleX) * deg;
        const cosSum = Math.cos(a1) * 0.42 + Math.cos(a2) * 0.36 + Math.cos(a3) * 0.22;
        const sLeg = torsoSpec.evalAtZ(zPos);
        const originY = sLeg.cy - sLeg.ry * 0.22;
        const totalDrop = (L.hipY + originY - 0.058 * S) / Math.max(0.6, cosSum);
        if (isFront) frontLegLen = totalDrop; else rearLegLen = totalDrop;

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, matHide, {
                digitigrade: true,
                upperLen: totalDrop * 0.42,
                lowerLen: totalDrop * 0.36,
                tarsusLen: totalDrop * 0.22,
                rTop: (isFront ? 0.145 : 0.135) * S,
                rJoint: (isFront ? 0.105 : 0.095) * S,
                rEnd: (isFront ? 0.082 : 0.076) * S,
                chubbyFlare: 0.22,
                profile: 'anatomical_leg',
                isLeg: true,
                origin: [sgn * (sLeg.rx * 0.76), originY, zPos],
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

            const paw = makeSculptedPawOrHoof(`paw_${prefix}${side}`, 'reptile_talon', {
                primary: matHide, claw: matHorn, pad: matArmor
            }, { scale: S * (isFront ? 1.18 : 1.08) });
            paw.position.set(...leg.footLocalPos);
            paw.rotation.set(...leg.footWorldFlatRot);
            leg.ankleBone.add(paw);

            if (L.armorTier >= 2 && isFront) {
                const bracer = makeMesh(`beast_bracer_${prefix}${side}`, makeConformedLimbCuff(leg, {
                    segment: 'lower', yStartFrac: 0.16, yEndFrac: 0.78,
                    clearance: 0.014 * S, flareTop: 0.014 * S, flareBot: 0.008 * S, radialSeg: 10
                }), matArmor);
                leg.lowerAttachFrame.add(bracer);

                const cuffRim = makeMesh(`beast_bracer_rim_${prefix}${side}`, makeConformedLimbCuff(leg, {
                    segment: 'lower', yStartFrac: 0.12, yEndFrac: 0.28,
                    clearance: 0.022 * S, flareTop: 0.016 * S, flareBot: 0.006 * S, radialSeg: 10
                }), matMetal);
                leg.lowerAttachFrame.add(cuffRim);
            }
        }
    }

    // 5. Spiked Ember Tail (buildCreatureTail)
    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matHide, {
        scale: S, style: 'terrestrial', name: 'beast_tail',
        points: [
            [0, 0, 0],
            [0, 0.04 * S, -0.24 * S],
            [0, 0.14 * S, -0.50 * S],
            [0, 0.24 * S, -0.74 * S]
        ],
        radii: [0.105 * S, 0.082 * S, 0.058 * S, 0.036 * S],
        boneCount: 3, bonePrefix: 'tail'
    });
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-24, 28], y: [-38, 38] } });
    }
    const tailClub = makeMesh('beast_tail_club', makeSmoothBlob(0.088 * S, {
        wSeg: 8, hSeg: 6, amp: 0.10, freq: 2.5, scaleX: 1.0, scaleY: 1.0, scaleZ: 1.25, seed: 71
    }), L.armorTier >= 1 ? matArmor : matHide);
    tailRes.tipBone.add(tailClub);
    const tailEmberTip = makeCrystalSpire('beast_tail_ember_tip', 0.038 * S * L.hornScale, 0.15 * S * L.hornScale, matEmber);
    tailEmberTip.rotation.x = -Math.PI * 0.45;
    tailEmberTip.position.set(0, 0.01 * S, -0.04 * S);
    tailRes.tipBone.add(tailEmberTip);
    if (L.armorTier >= 1) {
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const sideSpike = makeCrystalSpire(`beast_tail_spike_${side}`, 0.024 * S, 0.095 * S, matHorn);
            sideSpike.position.set(sgn * 0.055 * S, 0.01 * S, -0.01 * S);
            sideSpike.rotation.set(-0.35, 0, -sgn * 1.15);
            tailRes.tipBone.add(sideSpike);
        }
    }

    // 6. Armor Tiers & Glowing Red Buff Crystal Clusters (Seat Clearance >= 0.15*S around L.saddleZ)
    if (L.armorTier >= 1) {
        // Front Shoulder & Rear Croup Dorsal Armor Ridges + Ember Crystals
        const clusterSpecs = [
            { tag: 'sh_l', z: L.frontZ * 0.88, ang: 0.46, h: 0.20, r: 0.052, mat: matEmber },
            { tag: 'sh_r', z: L.frontZ * 0.88, ang: -0.46, h: 0.18, r: 0.048, mat: matEmber },
            { tag: 'sh_c', z: L.frontZ * 1.08, ang: 0.0, h: 0.22, r: 0.058, mat: matArmor },
            { tag: 'cr_l', z: L.rearZ * 0.92, ang: 0.38, h: 0.15, r: 0.042, mat: matEmber },
            { tag: 'cr_r', z: L.rearZ * 0.92, ang: -0.38, h: 0.14, r: 0.040, mat: matArmor }
        ];
        for (const cs of clusterSpecs) {
            const frame = torsoSpec.evalSurfaceFrameAt(cs.z, cs.ang, -0.022 * S);
            const spire = makeCrystalSpire(`beast_crystal_${cs.tag}`, cs.r * S * L.hornScale, cs.h * S * L.hornScale, cs.mat);
            spire.position.set(...frame.pos);
            spire.rotation.set(-0.32 + (rand() - 0.5) * 0.10, 0, -cs.ang * 0.92);
            bodyPivot.add(spire);
        }
    }

    if (L.armorTier >= 2) {
        // Chest Breastplate + Circular Red Buff Rune Medallion (Front Focal & Hero Asymmetry)
        const sChest = torsoSpec.evalAtZ(L.halfL * 0.72);
        const chestPlate = markNamedPart(makeMesh('beast_chest_plate', makeRoundedBox(0.32 * S, 0.26 * S, 0.068 * S, 0.020 * S, 2, 2.3), matArmor));
        chestPlate.position.set(0, sChest.cy - 0.04 * S, L.halfL * 0.88);
        chestPlate.rotation.x = 0.28;
        bodyPivot.add(chestPlate);

        const medallion = markNamedPart(makeMesh('beast_buff_medallion', makeLatheProfile([
            [0, -0.018 * S], [0.095 * S, -0.018 * S], [0.102 * S, 0.008 * S], [0.088 * S, 0.022 * S], [0, 0.022 * S]
        ], 14), matMetal));
        medallion.position.set(0, sChest.cy - 0.04 * S, L.halfL * 0.925);
        medallion.rotation.x = Math.PI * 0.5 + 0.28;
        bodyPivot.add(medallion);
        mountSurfaceDecal('decal_chest_buff_rune', medallion, decalRuneMat, [0.16 * S, 0.16 * S], {
            face: '+y', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
        });

        // Asymmetric Left Flank Rune Trophy Buckle
        const flankL = torsoSpec.evalSurfaceFrameAt(L.frontZ * 0.42, 1.18, 0.008 * S);
        const trophyPad = makeMesh('beast_flank_trophy_l', makeRoundedBox(0.055 * S, 0.15 * S, 0.17 * S, 0.016 * S, 1, 2.3), matMetal);
        trophyPad.position.set(...flankL.pos);
        trophyPad.rotation.set(0, 0.14, -0.24);
        bodyPivot.add(trophyPad);
        const trophyGem = makeMesh('beast_flank_gem_l', makeSmoothBlob(0.036 * S, { wSeg: 8, hSeg: 6, scaleX: 0.65, scaleY: 1.0, scaleZ: 1.0 }), matEmber);
        trophyGem.position.set(flankL.pos[0] + 0.024 * S, flankL.pos[1], flankL.pos[2]);
        bodyPivot.add(trophyGem);
    }

    if (L.armorTier >= 3) {
        // Heavy Layered Obsidian Shoulder Pauldrons & Flanking Ember Tusks
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const shFrame = torsoSpec.evalSurfaceFrameAt(L.frontZ * 0.88, sgn * 0.98, 0.006 * S);
            const pauldron = markNamedPart(makeMesh(`beast_pauldron_${side}`, makeCurvedPatch(0.26 * S, 0.28 * S, 0.034 * S, 1.65 / S, 1.25 / S, {
                segX: 6, segY: 4, oval: 0.30
            }), matArmor));
            pauldron.position.set(...shFrame.pos);
            pauldron.rotation.set(0.18, sgn * Math.PI * 0.5, -sgn * 0.34);
            bodyPivot.add(pauldron);

            const trimBar = makeMesh(`beast_pauldron_trim_${side}`, makeRoundedBox(0.042 * S, 0.048 * S, 0.22 * S, 0.012 * S, 1, 2.4), matMetal);
            trimBar.position.set(shFrame.pos[0] + sgn * 0.024 * S, shFrame.pos[1] + 0.03 * S, shFrame.pos[2]);
            trimBar.rotation.z = -sgn * 0.34;
            bodyPivot.add(trimBar);

            const shoulderSpire = makeCrystalSpire(`beast_pauldron_spire_${side}`, 0.044 * S * L.hornScale, 0.22 * S * L.hornScale, matEmber);
            shoulderSpire.position.set(shFrame.pos[0] + sgn * 0.015 * S, shFrame.pos[1] + 0.06 * S, shFrame.pos[2] - 0.02 * S);
            shoulderSpire.rotation.set(-0.28, 0, -sgn * 0.65);
            bodyPivot.add(shoulderSpire);

            // Rear Croup War-Plate
            const crFrame = torsoSpec.evalSurfaceFrameAt(L.rearZ * 0.88, sgn * 0.82, 0.005 * S);
            const croupPlate = makeMesh(`beast_croup_plate_${side}`, makeCurvedPatch(0.20 * S, 0.22 * S, 0.028 * S, 1.5 / S, 1.0 / S, {
                segX: 6, segY: 3, oval: 0.32
            }), matArmor);
            croupPlate.position.set(...crFrame.pos);
            croupPlate.rotation.set(-0.15, sgn * Math.PI * 0.5, -sgn * 0.28);
            bodyPivot.add(croupPlate);
        }
    }

    // 7. Standard Quadruped Sockets & Analytical Colliders
    const seatPt = torsoSpec.evalSurfaceAt(L.saddleZ, 0, 0.032 * S);
    addSocket('rider_seat', bodyPivot, seatPt, [0, 0, 0], { accepts: ['character_rider'] });
    addSocket('head_top', headOffset, [0, L.craniumH * 0.62, 0.04 * S], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    const mouthParent = (faceRes && faceRes.jawPivot) ? faceRes.jawPivot : headOffset;
    const mouthPos = (faceRes && faceRes.jawMouthAnchorLocal) ? faceRes.jawMouthAnchorLocal : [0, -0.05 * S, L.headLen * 0.82];
    addSocket('mouth_fx', mouthParent, mouthPos, [0, 0, 0], { accepts: ['vfx_breath'] });

    addAutoCollider(animGroup, { name: 'col_beast_body', type: 'capsule', parentNode: animGroup, layer: 'creature', axis: 'z' });
    addAutoCollider(headMesh, { name: 'col_beast_head', type: 'sphere', parentNode: headOffset, layer: 'creature' });

    const sMid = torsoSpec.evalAtZ(L.saddleZ);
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
            saddleStraddleWidth: Number((sMid.rx * 2).toFixed(4))
        }
    });
}