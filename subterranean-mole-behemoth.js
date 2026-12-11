// Asset: subterranean_mole_behemoth | Pack: mecha_kaiju | OpenPoly3D V1.0 Recipe
// Subterranean Mole-Behemoth with rotary dual-auger drill claws, star-nose sensory crown & geothermal carapace.
export const meta = {
    id: 'subterranean_mole_behemoth',
    name: 'Subterranean Mole-Behemoth with Drill Claws',
    pack: 'mecha_kaiju',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['boss_creature', 'burrowing_behemoth', 'equippable_sockets'],
    sceneTags: ['kaiju', 'mole', 'behemoth', 'drill', 'subterranean', 'creature', 'quadruped'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_magma', options: ['obsidian_magma', 'slate_cobalt', 'granite_amber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 1.88, min: 1.64, max: 2.16, step: 0.06 },
        drillScale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.28, step: 0.06 },
        armorTier: { type: 'number', group: 'structure', default: 2, min: 0, max: 3, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Obsidian Burrower', values: { colorway: 'obsidian_magma', accentColor: '', bodyLength: 1.88, drillScale: 1.0, armorTier: 2, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Unarmored Mole-Whelp', values: { colorway: 'granite_amber', accentColor: '', bodyLength: 1.64, drillScale: 0.82, armorTier: 0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Siege-Rig Titan', values: { colorway: 'obsidian_magma', accentColor: '#FF9E2C', bodyLength: 2.16, drillScale: 1.24, armorTier: 3, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Deep-Core Bore', values: { colorway: 'slate_cobalt', accentColor: '#00E5FF', bodyLength: 1.94, drillScale: 1.06, armorTier: 2, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Carapace Tunneler', values: { colorway: 'granite_amber', accentColor: '#FF3B6B', bodyLength: 1.76, drillScale: 1.16, armorTier: 1, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['seismic_drill_mech', 'cavern_crystal_obelisk', 'subterranean_ore_cart', 'magma_fissure_vfx'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeLatheProfile, makeTaperedTube, makeBeveledExtrude, makeCurvedPatch, makeSmoothBlob,
        makeCanvasDecal, mountSurfaceDecal, blendSeamNormals,
        createCreatureTorsoSpec, makeCreatureHeadLoft, evalCreatureHeadPoint, buildCreatureFacialFeatures,
        buildCreatureNeck, buildCreatureTail, makeConformedHeadArmor, makeConformedLimbCuff,
        makeSkinnedLimb, makeSculptedPawOrHoof,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_magma', 'slate_cobalt', 'granite_amber'], 'obsidian_magma');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 1.64, 2.16, 1.88);
    const drillScale = clamp(options.drillScale, 0.80, 1.28, 1.0);
    const armorTier = clampInt(options.armorTier, 0, 3, 2);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, drillScale, armorTier, nightMode, scale: S });

    const PALETTES = {
        obsidian_magma: {
            hide: '#3D373D', belly: '#756660', snout: '#C98984', stone: '#4F4B52',
            iron: '#3A414A', steel: '#B8C4D0', brass: '#D4A24C', core: '#FF9E2C'
        },
        slate_cobalt: {
            hide: '#34414F', belly: '#6E7D8C', snout: '#B98C96', stone: '#4B5766',
            iron: '#2E3642', steel: '#C2D0DC', brass: '#BFA054', core: '#00E5FF'
        },
        granite_amber: {
            hide: '#5C4B3E', belly: '#9E8772', snout: '#D69586', stone: '#6E665E',
            iron: '#433D38', steel: '#BCC4CA', brass: '#D9A74A', core: '#FF6B35'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.obsidian_magma;
    const coreHex = resolveHex(accentColor, pal.core);

    const L = strictLayout({
        S,
        len: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.46 * S,
        chestRy: 0.44 * S,
        hipY: 0.78 * S,
        frontZ: bodyLength * 0.30 * S,
        rearZ: -bodyLength * 0.30 * S,
        seatZ: 0.04 * S,
        headLen: 0.56 * S,
        neckH: 0.22 * S,
        neckFwd: 0.28 * S,
        drillLen: 0.52 * S * drillScale,
        rDrillBase: 0.135 * S * drillScale,
        rDrillTip: 0.018 * S * drillScale,
        footClearY: 0.065 * S
    });

    const matHide = makeMat('mat_mole_hide', 'organic_skin', {
        color: pal.hide, roughness: 0.64, metalness: 0.02, microKind: 'hide_wrinkle',
        aoMode: 'warm', aoBottom: 0.62, aoTop: 1.04
    });
    const matBelly = makeMat('mat_mole_belly', 'secondary_trim', {
        color: pal.belly, roughness: 0.78, metalness: 0.02, microKind: 'scales'
    });
    const matSnout = makeMat('mat_mole_snout', 'organic_skin', {
        color: pal.snout, roughness: 0.46, metalness: 0.02
    });
    const matStone = makeMat('mat_mole_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.04, microKind: 'stone'
    });
    const matIron = makeMat('mat_mole_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88, microKind: 'metal'
    });
    const matSteel = makeMat('mat_mole_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, microKind: 'metal'
    });
    const matBrass = makeMat('mat_mole_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.86
    });
    const matCore = makeMat('mat_mole_core', 'emissive_core', {
        color: coreHex, roughness: 0.12, metalness: 0.14,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.28,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matBadgeDecal = makeCanvasDecal('mat_mole_badge_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#2B3038';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = w * 0.05;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.41, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = coreHex;
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.20);
        ctx.lineTo(w * 0.68, h * 0.62);
        ctx.lineTo(w * 0.5, h * 0.54);
        ctx.lineTo(w * 0.32, h * 0.62);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#EEF5FB';
        ctx.font = `bold ${Math.round(w * 0.14)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('BORE-09', w * 0.5, h * 0.76, w * 0.66);
    }, {
        size: 256, clipCircle: true, roughness: 0.42, metalness: 0.15,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.08,
        nightEmissive: coreHex, nightEmissiveIntensity: 0.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_magma;
        const c = rHex(applied.accentColor, p.core);
        if (matByName.mat_mole_hide) matByName.mat_mole_hide.color.set(p.hide);
        if (matByName.mat_mole_belly) matByName.mat_mole_belly.color.set(p.belly);
        if (matByName.mat_mole_snout) matByName.mat_mole_snout.color.set(p.snout);
        if (matByName.mat_mole_stone) matByName.mat_mole_stone.color.set(p.stone);
        if (matByName.mat_mole_iron) matByName.mat_mole_iron.color.set(p.iron);
        if (matByName.mat_mole_steel) matByName.mat_mole_steel.color.set(p.steel);
        if (matByName.mat_mole_brass) matByName.mat_mole_brass.color.set(p.brass);
        if (matByName.mat_mole_core) {
            matByName.mat_mole_core.color.set(c);
            setDayEmissive(matByName.mat_mole_core, c, 0.28);
            setNightEmissive(matByName.mat_mole_core, c, 1.45);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-16, 18], y: [-28, 28], z: [-12, 12] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.88, 0.84, 0.07 * S, {
        proportionMode: 'heroic_steed',
        dorsalRidge: 0.14,
        sternalKeel: 0.16,
        bellyFlat: 0.22,
        muscleProfile: { pectoralBulge: 0.26, ribFluting: 0.12, flankTuck: 0.14, haunchFlare: 0.20 }
    });
    const torsoMesh = markNamedPart(makeMesh('mole_torso', torsoSpec.makeTorsoGeo({ tubularSeg: lodSeg(22, 14), radialSeg: lodSeg(18, 12) }), matHide));
    bodyPivot.add(torsoMesh);

    const sFront = torsoSpec.evalAtZ(L.frontZ);
    const sMid = torsoSpec.evalAtZ(L.seatZ);
    const sRear = torsoSpec.evalAtZ(L.rearZ);

    // Muscular scapula humps & haunch masses blended into torso
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const scapGeo = makeSmoothBlob(0.24 * S, { wSeg: 10, hSeg: 8, amp: 0.05, scaleX: 0.82, scaleY: 1.05, scaleZ: 1.25, seed: side === 'l' ? 11 : 19 });
        const scapMesh = makeMesh(`mole_scapula_${side}`, scapGeo, matHide);
        scapMesh.position.set(sgn * (sFront.rx * 0.68), sFront.cy + sFront.ry * 0.22, L.frontZ + 0.04 * S);
        bodyPivot.add(scapMesh);
        scapMesh.updateMatrixWorld(true);
        torsoMesh.updateMatrixWorld(true);
        blendSeamNormals(scapMesh, scapMesh.matrixWorld, torsoMesh, torsoMesh.matrixWorld, 0.12 * S);

        const haunchGeo = makeSmoothBlob(0.21 * S, { wSeg: 10, hSeg: 8, amp: 0.04, scaleX: 0.85, scaleY: 1.02, scaleZ: 1.18, seed: side === 'l' ? 23 : 29 });
        const haunchMesh = makeMesh(`mole_haunch_${side}`, haunchGeo, matHide);
        haunchMesh.position.set(sgn * (sRear.rx * 0.68), sRear.cy + sRear.ry * 0.05, L.rearZ - 0.02 * S);
        bodyPivot.add(haunchMesh);
        haunchMesh.updateMatrixWorld(true);
        blendSeamNormals(haunchMesh, haunchMesh.matrixWorld, torsoMesh, torsoMesh.matrixWorld, 0.11 * S);
    }

    // Ventral countershaded underbelly scutes (strictly inside [-0.72*halfL, +0.72*halfL])
    const bellyZSteps = [-0.54, -0.18, 0.18, 0.54];
    for (let i = 0; i < bellyZSteps.length; i++) {
        const zB = bellyZSteps[i] * L.halfL;
        const sB = torsoSpec.evalAtZ(zB);
        const scuteGeo = makeCurvedPatch(sB.rx * 1.18, 0.24 * S, 0.022 * S, 1.35, 0.35, { segX: 6, segY: 3, oval: 0.65 });
        const scute = makeMesh(`mole_belly_scute_${i}`, scuteGeo, matBelly);
        scute.position.set(0, sB.botY + 0.008 * S, zB);
        scute.rotation.x = Math.PI * 0.5;
        bodyPivot.add(scute);
    }

    // Muscular short bull-neck + armored mole head
    const headSpec = {
        headProfile: 'draconic',
        headLen: L.headLen,
        craniumW: 0.36 * S,
        craniumH: 0.30 * S,
        snoutW: 0.20 * S,
        snoutH: 0.17 * S,
        snoutDrop: 0.04 * S,
        browRidge: 0.18,
        cheekboneFlare: 0.20
    };
    const neckRes = buildCreatureNeck(torsoSpec, bodyPivot, matHide, {
        scale: S, name: 'mole_neck', zNeck: L.halfL * 0.80,
        neckH: L.neckH, neckFwd: L.neckFwd,
        rBase: 0.26 * S, rMid: 0.22 * S, rTip: 0.165 * S,
        craniumW: headSpec.craniumW, craniumH: headSpec.craniumH, boneCount: 3
    });

    // Ventral neck armor collar plates via evalNeckSurfaceAt
    if (armorTier >= 1) {
        for (const [idx, uN] of [0.28, 0.62].entries()) {
            const throatInfo = neckRes.evalNeckSurfaceAt(uN, Math.PI, 0.004 * S);
            const throatGeo = makeRoundedBox(0.24 * S, 0.032 * S, 0.11 * S, 0.010 * S, 1, 2.3);
            const throatPlate = makeMesh(`mole_throat_scute_${idx}`, throatGeo, matBelly);
            throatPlate.position.set(...throatInfo.localPos);
            throatPlate.rotation.x = throatInfo.rotX;
            throatInfo.bone.add(throatPlate);
        }
    }

    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckRes.tipBone, [0, 0, 0], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-24, 28], y: [-38, 38], z: [-18, 18] }
    }));
    const headOffset = makeBoneOffset(headPivot, 'head_pitch_offset', [0.14, 0, 0], [0, -0.02 * S, 0], { isPreview: false });
    const headMesh = markNamedPart(makeMesh('mole_head', makeCreatureHeadLoft(headSpec), matHide));
    headOffset.add(headMesh);

    const faceRes = buildCreatureFacialFeatures(headSpec, headMesh, headPivot, {
        skin: matHide, primary: matHide, trim: matBelly, horn: matSteel, teeth: matSteel
    }, {
        faceHost: headOffset,
        archetypeRole: 'draconic',
        irisColor: coreHex,
        pupilShape: 'slit',
        eyeRadius: 0.032 * S,
        browFierceness: 0.85,
        hasArticulatedJaw: true,
        fangPairs: 2
    });

    // Iconic Star-Nosed Mole tactile sensory crown at snout tip
    const snoutHubPt = evalCreatureHeadPoint(headSpec, 0.96, 0, -0.008 * S);
    const snoutPadGeo = makeLatheProfile([[0, -0.025 * S], [0.068 * S, -0.015 * S], [0.072 * S, 0.012 * S], [0.052 * S, 0.030 * S], [0, 0.034 * S]], 12);
    const snoutPad = makeMesh('mole_snout_pad', snoutPadGeo, matSnout);
    snoutPad.position.set(0, snoutHubPt[1] - 0.018 * S, snoutHubPt[2] + 0.010 * S);
    snoutPad.rotation.x = Math.PI * 0.5;
    headOffset.add(snoutPad);

    const tendrilCount = 10;
    const tendrilGeo = makeLatheProfile([[0, -0.012 * S], [0.014 * S, 0], [0.011 * S, 0.048 * S], [0.005 * S, 0.088 * S], [0, 0.096 * S]], 8);
    for (let i = 0; i < tendrilCount; i++) {
        const ang = (i / tendrilCount) * Math.PI * 2 + 0.15;
        const tMesh = makeMesh(`mole_star_tendril_${i}`, tendrilGeo, matSnout);
        tMesh.position.set(
            Math.cos(ang) * 0.050 * S,
            snoutHubPt[1] - 0.018 * S + Math.sin(ang) * 0.044 * S,
            snoutHubPt[2] + 0.022 * S
        );
        tMesh.rotation.set(Math.PI * 0.32, 0, ang - Math.PI * 0.5);
        headOffset.add(tMesh);
    }

    // Armored ear hoods (tucked subterranean ears)
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earPt = evalCreatureHeadPoint(headSpec, 0.24, sgn * 68, -0.010 * S);
        const earPivot = mountPivotAtLocal(`ear_${side}_pivot`, headOffset, earPt, {
            role: 'ear_twitch', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-15, 15], z: [-18, 18] }
        });
        const earGeo = makeRoundedBox(0.055 * S, 0.075 * S, 0.085 * S, 0.018 * S, 1, 2.3, 0.72);
        const earMesh = makeMesh(`mole_ear_${side}`, earGeo, matHide);
        earMesh.position.set(sgn * 0.018 * S, 0.015 * S, -0.015 * S);
        earMesh.rotation.set(-0.22, sgn * 0.30, -sgn * 0.25);
        earPivot.add(earMesh);
    }

    // Conformed Head Armor Chamfron + Geothermal Brow Lamp (tier >= 2)
    if (armorTier >= 2) {
        const chamfronGeo = makeConformedHeadArmor(headSpec, {
            tStart: 0.16, tEnd: 0.84, spanAngleDeg: 74, thickness: 0.020 * S, clearance: 0.014 * S, crestHeight: 0.024 * S
        });
        headOffset.add(markNamedPart(makeMesh('mole_head_chamfron', chamfronGeo, matIron)));

        const lampPt = evalCreatureHeadPoint(headSpec, 0.34, 0, 0.064 * S);
        const lampHousing = makeMesh('mole_brow_lamp_housing', makeRoundedBox(0.095 * S, 0.058 * S, 0.072 * S, 0.014 * S, 1, 2.3), matBrass);
        lampHousing.position.set(0, lampPt[1], lampPt[2]);
        lampHousing.rotation.x = 0.22;
        headOffset.add(lampHousing);

        const lampCore = makeMesh('mole_brow_lamp_core', makeRoundedBox(0.068 * S, 0.034 * S, 0.026 * S, 0.008 * S, 1, 2.4), matCore);
        lampCore.position.set(0, lampPt[1] - 0.004 * S, lampPt[2] + 0.032 * S);
        lampCore.rotation.x = 0.22;
        headOffset.add(lampCore);
    }

    // Quadruped Skinned Legs + Rotary Dual-Auger Drill Claws on Front Forelimbs
    const deg = Math.PI / 180;
    const drillPivots = {};
    let frontLegLen = 0;
    let rearLegLen = 0;

    for (const [prefix, isFront, zPos] of [['f', true, L.frontZ], ['r', false, L.rearZ]]) {
        const restX = isFront ? 10 : -18;
        const lowerX = isFront ? -14 : 38;
        const ankleX = isFront ? -4 : -20;
        const a1 = restX * deg;
        const a2 = (restX + lowerX) * deg;
        const a3 = (restX + lowerX + ankleX) * deg;
        const cosSum = Math.cos(a1) * 0.42 + Math.cos(a2) * 0.36 + Math.cos(a3) * 0.22;
        const sLeg = torsoSpec.evalAtZ(zPos);
        const originY = sLeg.cy - sLeg.ry * 0.22;
        const totalDrop = (L.hipY + originY - L.footClearY) / Math.max(0.6, cosSum);
        if (isFront) frontLegLen = totalDrop;
        else rearLegLen = totalDrop;

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, matHide, {
                digitigrade: true,
                upperLen: totalDrop * 0.42,
                lowerLen: totalDrop * 0.36,
                tarsusLen: totalDrop * 0.22,
                rTop: (isFront ? 0.165 : 0.150) * S,
                rJoint: (isFront ? 0.125 : 0.105) * S,
                rEnd: (isFront ? 0.112 : 0.084) * S,
                chubbyFlare: 0.22,
                profile: 'anatomical_leg',
                isLeg: true,
                origin: [sgn * (sLeg.rx * 0.78), originY, zPos],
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

            // Armored forearm cuff on front legs
            if (isFront) {
                const cuffGeo = makeConformedLimbCuff(leg, {
                    segment: 'lower', yStartFrac: 0.30, yEndFrac: 0.94,
                    clearance: 0.015 * S, flareTop: 0.016 * S, flareBot: 0.026 * S, radialSeg: 14
                });
                const cuffMesh = makeMesh(`drill_bracer_${side}`, cuffGeo, armorTier >= 1 ? matIron : matStone);
                leg.lowerAttachFrame.add(cuffMesh);
            }

            // Planted paw base on y = 0
            const paw = makeSculptedPawOrHoof(`paw_${prefix}${side}`, 'reptile_talon', {
                primary: matHide, claw: matSteel, pad: matBelly
            }, { scale: S * (isFront ? 1.28 : 1.18) });
            paw.position.set(...leg.footLocalPos);
            paw.rotation.set(...leg.footWorldFlatRot);
            leg.ankleBone.add(paw);

            // Signature Rotary Drill-Claw Assembly on Front Forepaws
            if (isFront) {
                const drillMount = makeOffsetGroup(leg.ankleBone, `drill_mount_${side}`, leg.footWorldFlatRot, leg.footLocalPos);
                const drillHousing = makeMesh(
                    `drill_housing_${side}`,
                    makeRoundedBox(0.24 * S * drillScale, 0.19 * S * drillScale, 0.22 * S * drillScale, 0.032 * S, 2, 2.3),
                    matIron
                );
                drillHousing.position.set(0, 0.105 * S * drillScale, 0.06 * S * drillScale);
                drillMount.add(drillHousing);

                const brassCollarGeo = makeLatheProfile([
                    [0, -0.025 * S], [L.rDrillBase * 1.12, -0.025 * S],
                    [L.rDrillBase * 1.16, 0.020 * S], [L.rDrillBase * 1.02, 0.045 * S], [0, 0.045 * S]
                ], lodSeg(16, 12));
                const brassCollar = makeMesh(`drill_collar_${side}`, brassCollarGeo, matBrass);
                brassCollar.position.set(0, 0.112 * S * drillScale, 0.155 * S * drillScale);
                brassCollar.rotation.x = Math.PI * 0.5;
                drillMount.add(brassCollar);

                // Side digging mole-spade claws flanking the rotary drill
                const spadePts = [
                    [0, -0.028 * S], [0.11 * S * drillScale, -0.018 * S],
                    [0.24 * S * drillScale, 0.010 * S], [0.16 * S * drillScale, 0.048 * S],
                    [0, 0.036 * S]
                ];
                const spadeGeo = makeBeveledExtrude(spadePts, 0.028 * S * drillScale, 0.008 * S, { axis: 'x', bevelSegments: 2 });
                for (const [cIdx, cSgn] of [-1, 1].entries()) {
                    const spade = makeMesh(`drill_spade_claw_${side}_${cIdx}`, spadeGeo, matSteel);
                    spade.position.set(cSgn * (L.rDrillBase * 0.86), 0.095 * S * drillScale, 0.12 * S * drillScale);
                    spade.rotation.set(0.14, cSgn * 0.26, cSgn * 0.18);
                    drillMount.add(spade);
                }

                // Zeroed rotary drill pivot spinning along local +Z
                const drillPivot = markNamedPart(mountPivotAtLocal(`drill_${side}_pivot`, drillMount, [0, 0.112 * S * drillScale, 0.185 * S * drillScale], {
                    role: 'drill_spin', order: 'XYZ', axes: ['z'],
                    limitsDeg: { z: [-360, 360] },
                    idleMotion: { spinRpm: 48, spinAxis: 'z' }
                }));
                drillPivots[side] = drillPivot;

                // Tapered steel auger cone along +Z (embedded -0.03*S into collar)
                const coneGeo = makeLatheProfile([
                    [0, -0.035 * S], [L.rDrillBase * 0.94, -0.035 * S],
                    [L.rDrillBase * 0.90, L.drillLen * 0.22],
                    [L.rDrillBase * 0.62, L.drillLen * 0.58],
                    [L.rDrillBase * 0.26, L.drillLen * 0.88],
                    [L.rDrillTip, L.drillLen],
                    [0, L.drillLen + 0.012 * S]
                ], lodSeg(16, 12));
                const coneMesh = markNamedPart(makeMesh(`drill_cone_${side}`, coneGeo, matIron));
                coneMesh.rotation.x = Math.PI * 0.5;
                drillPivot.add(coneMesh);

                // 3 Helical steel cutting flutes spiraling around the auger cone
                const fluteCount = 3;
                const fluteSteps = 12;
                for (let f = 0; f < fluteCount; f++) {
                    const basePhase = (f / fluteCount) * Math.PI * 2;
                    const pts = [];
                    const rads = [];
                    for (let k = 0; k <= fluteSteps; k++) {
                        const t = k / fluteSteps;
                        const zF = t * L.drillLen * 0.95;
                        const rCone = L.rDrillBase * (1 - t * 0.84) + L.rDrillTip * t;
                        const ang = basePhase + sgn * t * Math.PI * 2.4;
                        pts.push([Math.cos(ang) * rCone, Math.sin(ang) * rCone, zF]);
                        rads.push((0.028 * (1 - t * 0.58) + 0.008) * S * drillScale);
                    }
                    const fluteGeo = makeTaperedTube(pts, rads, lodSeg(16, 10), 6, { profile: 'blade_lock', ridge: 0.45 });
                    drillPivot.add(makeMesh(`drill_flute_${side}_${f}`, fluteGeo, matSteel));
                }

                // Glowing geothermal bore ring embedded at base of drill cone
                const glowRingGeo = makeLatheProfile([
                    [0, 0.010 * S], [L.rDrillBase * 0.99, 0.010 * S],
                    [L.rDrillBase * 0.99, 0.046 * S], [0, 0.046 * S]
                ], 14);
                const glowRing = makeMesh(`drill_heat_ring_${side}`, glowRingGeo, matCore);
                glowRing.rotation.x = Math.PI * 0.5;
                drillPivot.add(glowRing);

                addSocket(`custom_drill_fx_${side}`, drillPivot, [0, 0, L.drillLen + 0.02 * S], [0, 0, 0], { accepts: ['vfx_impact'] });
            }
        }
    }

    // Dorsal Carapace Plates & Geothermal Vents (respecting rider_seat clearance |z - seatZ| <= 0.14*S)
    if (armorTier >= 1) {
        const plateSpecs = [
            { zFrac: 0.56, w: 0.62, d: 0.24, h: 0.052, step: 0.010 },
            { zFrac: 0.34, w: 0.70, d: 0.24, h: 0.056, step: 0.022 },
            { zFrac: -0.22, w: 0.64, d: 0.25, h: 0.054, step: 0.022 },
            { zFrac: -0.46, w: 0.52, d: 0.23, h: 0.048, step: 0.012 },
            { zFrac: -0.66, w: 0.38, d: 0.20, h: 0.042, step: 0.004 }
        ];
        for (let i = 0; i < plateSpecs.length; i++) {
            const ps = plateSpecs[i];
            const zP = ps.zFrac * L.halfL;
            if (Math.abs(zP - L.seatZ) <= 0.14 * S) continue;
            const frame = torsoSpec.evalSurfaceFrameAt(zP, 0, ps.step * S);
            const pGeo = makeCurvedPatch(ps.w * S, ps.d * S, ps.h * S, 1.45, 0.45, { segX: 6, segY: 3, oval: 0.45 });
            const pMesh = makeMesh(`mole_carapace_plate_${i}`, pGeo, armorTier >= 2 ? matStone : matBelly);
            pMesh.position.set(...frame.pos);
            pMesh.rotation.set(-Math.PI * 0.5 + frame.rotLongitudinal[0], 0, 0);
            bodyPivot.add(pMesh);

            if (i === 0) {
                mountSurfaceDecal('mole_carapace_badge', pMesh, matBadgeDecal, [0.16 * S, 0.16 * S], {
                    face: '+z', shape: 'circle', surfaceOffset: 0.005 * S, conformToSurface: 'auto', parent: bodyPivot
                });
            }
        }
    }

    // Geothermal Flank Vents & Riveted Harness (armorTier >= 2)
    if (armorTier >= 2) {
        const ventZ = [L.frontZ * 0.55, L.rearZ * 0.60];
        for (let vi = 0; vi < ventZ.length; vi++) {
            for (const side of ['l', 'r']) {
                const sgn = side === 'l' ? 1 : -1;
                const vFrame = torsoSpec.evalSurfaceFrameAt(ventZ[vi], sgn * 0.72, 0.010 * S);
                const ventGrp = makeOffsetGroup(bodyPivot, `mole_vent_grp_${vi}_${side}`, [0, 0, -sgn * 0.68], vFrame.pos);
                const cowl = makeMesh(`mole_vent_cowl_${vi}_${side}`, makeRoundedBox(0.11 * S, 0.08 * S, 0.20 * S, 0.018 * S, 1, 2.3), matIron);
                ventGrp.add(cowl);
                const vCore = makeMesh(`mole_vent_core_${vi}_${side}`, makeRoundedBox(0.068 * S, 0.056 * S, 0.14 * S, 0.010 * S, 1, 2.4), matCore);
                vCore.position.set(0, 0.022 * S, 0);
                ventGrp.add(vCore);
            }
        }
    }

    // Heavy Siege Rig: Twin Exhaust Stacks + Armored Shoulder Pauldrons (armorTier >= 3)
    if (armorTier >= 3) {
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const stFrame = torsoSpec.evalSurfaceFrameAt(L.frontZ * 0.42, sgn * 0.52, -0.015 * S);
            const stackGeo = makeLatheProfile([
                [0, -0.04 * S], [0.062 * S, -0.04 * S], [0.054 * S, 0.24 * S],
                [0.068 * S, 0.28 * S], [0.046 * S, 0.30 * S], [0, 0.29 * S]
            ], 12);
            const stackMesh = makeMesh(`mole_exhaust_stack_${side}`, stackGeo, matIron);
            stackMesh.position.set(...stFrame.pos);
            stackMesh.rotation.set(-0.34, 0, -sgn * 0.36);
            bodyPivot.add(stackMesh);

            const ringMesh = makeMesh(`mole_exhaust_ring_${side}`, makeLatheProfile([[0, 0], [0.072 * S, 0], [0.072 * S, 0.032 * S], [0, 0.032 * S]], 12), matBrass);
            ringMesh.position.set(stFrame.pos[0] + sgn * 0.04 * S, stFrame.pos[1] + 0.11 * S, stFrame.pos[2] - 0.04 * S);
            ringMesh.rotation.set(-0.34, 0, -sgn * 0.36);
            bodyPivot.add(ringMesh);
        }
    }

    // Hero Asymmetric Accent 1: Glowing Subterranean Crystal Cluster on Left Rear Flank
    const crysAnchor = torsoSpec.evalSurfaceFrameAt(L.rearZ * 0.72, 0.58, -0.020 * S);
    const crysOffsets = [
        { pos: [0, 0, 0], h: 0.26, r: 0.056, rot: [-0.28, 0.15, -0.42] },
        { pos: [0.05 * S, -0.02 * S, 0.06 * S], h: 0.18, r: 0.042, rot: [0.18, -0.25, -0.68] },
        { pos: [-0.03 * S, 0.01 * S, -0.06 * S], h: 0.20, r: 0.044, rot: [-0.52, 0.30, -0.26] }
    ];
    for (let ci = 0; ci < crysOffsets.length; ci++) {
        const co = crysOffsets[ci];
        const cGeo = makeLatheProfile([
            [0, -0.03 * S], [co.r * S, 0], [co.r * 0.85 * S, co.h * 0.72 * S], [0, co.h * S]
        ], 6);
        const cMesh = makeMesh(`mole_crystal_cluster_l_${ci}`, cGeo, matCore);
        cMesh.position.set(crysAnchor.pos[0] + co.pos[0], crysAnchor.pos[1] + co.pos[1], crysAnchor.pos[2] + co.pos[2]);
        cMesh.rotation.set(...co.rot);
        bodyPivot.add(cMesh);
    }

    // Hero Asymmetric Accent 2: Seismic Beacon & Survey Pack strapped on Right Shoulder Flank
    const packFrame = torsoSpec.evalSurfaceFrameAt(L.frontZ * 0.18, -0.82, 0.018 * S);
    const packGroup = makeOffsetGroup(bodyPivot, 'mole_seismic_pack_r', [0.05, 0, 0.78], packFrame.pos);
    packGroup.add(makeMesh('mole_seismic_case_r', makeRoundedBox(0.14 * S, 0.10 * S, 0.22 * S, 0.020 * S, 1, 2.3), matBrass));
    const beaconLens = makeMesh('mole_seismic_beacon_r', makeRoundedBox(0.055 * S, 0.055 * S, 0.055 * S, 0.014 * S, 1, 2.5), matCore);
    beaconLens.position.set(0, 0.058 * S, 0.05 * S);
    packGroup.add(beaconLens);

    // Stout Armored Burrowing Tail + Spade Club Tip
    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matHide, {
        scale: S, style: 'terrestrial', name: 'mole_tail',
        zAttach: -L.halfL * 0.80,
        points: [[0, 0, 0], [0, -0.06 * S, -0.22 * S], [0, -0.02 * S, -0.44 * S]],
        radii: [0.145 * S, 0.105 * S, 0.052 * S],
        boneCount: 3, bonePrefix: 'tail'
    });
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-20, 24], y: [-30, 30] } });
    }
    const tailClubGeo = makeRoundedBox(0.16 * S, 0.11 * S, 0.22 * S, 0.032 * S, 2, 2.3, 0.75);
    const tailClub = markNamedPart(makeMesh('mole_tail_club', tailClubGeo, armorTier >= 1 ? matStone : matBelly));
    tailClub.position.set(0, 0, -0.07 * S);
    tailClub.rotation.set((rand() - 0.5) * 0.06, 0, 0);
    tailRes.tipBone.add(tailClub);

    // Mandatory Standard Quadruped Sockets
    const seatPt = torsoSpec.evalSurfaceAt(L.seatZ, 0, 0.035 * S);
    addSocket('rider_seat', bodyPivot, seatPt, [0, 0, 0], { accepts: ['character_rider'] });
    addSocket('head_top', headOffset, [0, 0.17 * S, 0.08 * S], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', faceRes?.jawHost || headOffset, faceRes?.jawMouthAnchorLocal || [0, -0.06 * S, L.headLen * 0.82], [0, 0, 0], { accepts: ['vfx_breath'] });

    // Analytical Physics Colliders (2 total: torso capsule + head sphere)
    addAutoCollider(animGroup, { name: 'col_behemoth_body', type: 'capsule', parentNode: animGroup, layer: 'creature', axis: 'z' });
    addAutoCollider(headMesh, { name: 'col_behemoth_head', type: 'sphere', parentNode: headPivot, layer: 'creature' });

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