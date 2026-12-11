// Asset: savanna_ostrich | Pack: animal_wild | OpenPoly3D V1.0 Recipe
// Archetype: creature_mount | Rig: quadruped_creature (bipedal digitigrade avian + Z-fold display wings)
// Features: 3-zone countershading, neck feather ruff, sculpted avian head + flat bill, didactyl feet, GPS ankle tracker, optional courier harness

export const meta = {
    id: 'savanna_ostrich',
    name: 'Savanna Ostrich',
    pack: 'animal_wild',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'floor',
        clearanceRadius: 0.72,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['wildlife_creature', 'equippable_sockets'],
    sceneTags: ['ostrich', 'bird', 'savanna', 'wildlife', 'flightless', 'creature', 'african'],
    region: ['africa', 'savanna'],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'male_jet', options: ['male_jet', 'female_tawny', 'royal_albino'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        neckHeight: { type: 'number', group: 'proportion', default: 0.78, min: 0.62, max: 0.94, step: 0.04 },
        wingSpread: { type: 'number', group: 'structure', default: 0.35, min: 0.0, max: 0.85, step: 0.05 },
        plumeTier: { type: 'number', group: 'structure', default: 2, min: 0, max: 3, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.82, max: 1.18, step: 0.04 }
    },
    presets: {
        default_hero: {
            label: 'Savanna Alpha Male',
            values: { colorway: 'male_jet', accentColor: '', neckHeight: 0.78, wingSpread: 0.35, plumeTier: 2, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Young Hen',
            values: { colorway: 'female_tawny', accentColor: '', neckHeight: 0.62, wingSpread: 0.05, plumeTier: 0, nightMode: false, scale: 0.82 }
        },
        grand_max: {
            label: 'Royal Courier Ostrich',
            values: { colorway: 'male_jet', accentColor: '#FF9E2C', neckHeight: 0.94, wingSpread: 0.85, plumeTier: 3, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Moonlit Spirit Strider',
            values: { colorway: 'royal_albino', accentColor: '#00E5FF', neckHeight: 0.82, wingSpread: 0.55, plumeTier: 3, nightMode: true, scale: 1.04 }
        },
        alt_silhouette: {
            label: 'Display Dance Hen',
            values: { colorway: 'female_tawny', accentColor: '#E86A33', neckHeight: 0.74, wingSpread: 0.70, plumeTier: 1, nightMode: false, scale: 0.96 }
        }
    },
    relatedAssets: ['savanna_acacia_tree', 'savanna_watering_hole', 'safari_ranger_hero', 'ostrich_egg_nest'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeGroup, makeBonePivot, makeBoneOffset,
        createCreatureTorsoSpec, makeCreatureHeadLoft, evalCreatureHeadPoint, buildCreatureFacialFeatures,
        buildCreatureNeck, buildCreatureTail,
        makeBackMountWingChain, buildAvianWingPlumage, makeFeatherGeo,
        makeSkinnedLimb, makeConformedLimbCuff, makeConformedSaddlePad, buildSaddleBedroll,
        makeRoundedBox, makeCurvedPatch, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['male_jet', 'female_tawny', 'royal_albino'], 'male_jet');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const neckHeight = clamp(options.neckHeight, 0.62, 0.94, 0.78);
    const wingSpread = clamp(options.wingSpread, 0.0, 0.85, 0.35);
    const plumeTier = clampInt(options.plumeTier, 0, 3, 2);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.82, 1.18, 1.0);

    setAppliedOptions({ colorway, accentColor, neckHeight, wingSpread, plumeTier, nightMode, scale: S });

    const PALETTES = {
        male_jet: {
            plumage: '#232730',
            belly: '#3A3F4B',
            plume: '#F4F0E6',
            skin: '#E09F91',
            beak: '#D9995A',
            claw: '#3B342F',
            leather: '#6A4226',
            harness: '#C44536',
            brass: '#D4A24C',
            eye: '#D68A28',
            beacon: '#FF9E2C'
        },
        female_tawny: {
            plumage: '#8A7562',
            belly: '#A8947E',
            plume: '#E2D8C4',
            skin: '#CFA695',
            beak: '#B89168',
            claw: '#463C34',
            leather: '#5E3D24',
            harness: '#3B8C5A',
            brass: '#C99A48',
            eye: '#A66B2C',
            beacon: '#FFB347'
        },
        royal_albino: {
            plumage: '#EAE4D8',
            belly: '#F6F2EA',
            plume: '#F6D992',
            skin: '#EBB7A8',
            beak: '#E2925A',
            claw: '#8A7968',
            leather: '#7A5438',
            harness: '#2F6FD6',
            brass: '#E6B84C',
            eye: '#2EA8B8',
            beacon: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.male_jet;
    const accentHex = resolveHex(accentColor, pal.beacon);

    const L = strictLayout({
        S,
        bodyLen: 0.86 * S,
        halfL: 0.43 * S,
        chestRx: 0.25 * S,
        chestRy: 0.275 * S,
        hipY: 1.04 * S,
        legZ: -0.02 * S,
        neckH: neckHeight * S,
        neckFwd: 0.17 * S,
        headLen: 0.24 * S,
        craniumW: 0.125 * S,
        craniumH: 0.115 * S,
        snoutW: 0.082 * S,
        snoutH: 0.044 * S,
        wingFold: clamp(1.0 - wingSpread, 0.12, 0.96, 0.65),
        humerusLen: 0.21 * S,
        radiusLen: 0.23 * S,
        manusLen: 0.15 * S,
        tailLen: 0.26 * S,
        plumeTier,
        wingSpread
    });

    const matPlumage = makeMat('mat_ostrich_plumage', 'primary_surface', {
        color: pal.plumage, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matBelly = makeMat('mat_ostrich_belly', 'secondary_trim', {
        color: pal.belly, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matPlume = makeMat('mat_ostrich_plume', 'cloth_accent', {
        color: pal.plume, roughness: 0.72, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matSkin = makeMat('mat_ostrich_skin', 'organic_skin', {
        color: pal.skin, roughness: 0.48, metalness: 0.02, microKind: 'hide_wrinkle'
    });
    const matBeak = makeMat('mat_ostrich_beak', 'secondary_trim', {
        color: pal.beak, roughness: 0.36, metalness: 0.04, microKind: 'horn_bone'
    });
    const matClaw = makeMat('mat_ostrich_claw', 'secondary_trim', {
        color: pal.claw, roughness: 0.42, metalness: 0.05, microKind: 'horn_bone'
    });
    const matLeather = makeMat('mat_ostrich_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather'
    });
    const matHarness = makeMat('mat_ostrich_harness', 'cloth_accent', {
        color: pal.harness, roughness: 0.76, metalness: 0.02, microKind: 'woven_basket'
    });
    const matBrass = makeMat('mat_ostrich_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBeacon = makeMat('mat_ostrich_beacon', 'emissive_core', {
        color: accentHex, roughness: 0.14, metalness: 0.12,
        emissive: accentHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
        dayEmissive: accentHex, dayEmissiveIntensity: 0.18,
        nightEmissive: accentHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matMedallionDecal = makeCanvasDecal('mat_ostrich_medallion_decal', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, rad = w * 0.46;
        ctx.fillStyle = pal.harness;
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = w * 0.06;
        ctx.stroke();
        ctx.strokeStyle = '#FFF6E5';
        ctx.lineWidth = w * 0.032;
        for (let i = 0; i < 8; i++) {
            const ang = (i / 8) * Math.PI * 2;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(ang) * rad * 0.28, cy + Math.sin(ang) * rad * 0.28);
            ctx.lineTo(cx + Math.cos(ang) * rad * 0.72, cy + Math.sin(ang) * rad * 0.72);
            ctx.stroke();
        }
        ctx.fillStyle = pal.brass;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.24, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.45, metalness: 0.18 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.male_jet;
        const aHex = rHex(applied.accentColor, p.beacon);
        if (matByName.mat_ostrich_plumage) matByName.mat_ostrich_plumage.color.set(p.plumage);
        if (matByName.mat_ostrich_belly) matByName.mat_ostrich_belly.color.set(p.belly);
        if (matByName.mat_ostrich_plume) matByName.mat_ostrich_plume.color.set(p.plume);
        if (matByName.mat_ostrich_skin) matByName.mat_ostrich_skin.color.set(p.skin);
        if (matByName.mat_ostrich_beak) matByName.mat_ostrich_beak.color.set(p.beak);
        if (matByName.mat_ostrich_harness) matByName.mat_ostrich_harness.color.set(p.harness);
        if (matByName.mat_ostrich_brass) matByName.mat_ostrich_brass.color.set(p.brass);
        if (matByName.mat_ostrich_beacon) {
            matByName.mat_ostrich_beacon.color.set(aHex);
            setDayEmissive(matByName.mat_ostrich_beacon, aHex, 0.18);
            setNightEmissive(matByName.mat_ostrich_beacon, aHex, 1.45);
        }
    });

    // ---- 1. Root & Plump Avian Torso ----
    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-22, 22], y: [-38, 38], z: [-18, 18] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.bodyLen, L.chestRx, L.chestRy, 0.94, 0.74, 0.032 * S, {
        dorsalRidge: 0.03,
        sternalKeel: 0.16,
        bellyFlat: 0.05
    });
    const torsoMesh = markNamedPart(makeMesh('ostrich_torso', torsoSpec.makeTorsoGeo({ tubularSeg: 20, radialSeg: 18 }), matPlumage));
    bodyPivot.add(torsoMesh);

    const sFront = torsoSpec.evalAtZ(L.halfL * 0.56);
    const sMid = torsoSpec.evalAtZ(0.0);
    const sRear = torsoSpec.evalAtZ(-L.halfL * 0.54);

    // Ventral belly countershading patch
    const bellyPatchGeo = makeCurvedPatch(sMid.rx * 1.32, L.bodyLen * 0.62, 0.016 * S, 2.2, 0.65, { segX: 6, segY: 3, oval: 0.85 });
    const bellyPatch = makeMesh('ostrich_belly_patch', bellyPatchGeo, matBelly);
    bellyPatch.position.set(0, sMid.botY + 0.012 * S, 0.02 * S);
    bellyPatch.rotation.set(Math.PI * 0.5, 0, 0);
    bodyPivot.add(bellyPatch);
    bellyPatchGeo.dispose();

    // Layered dorsal mantle plumage for rich top-down & back-3/4 silhouette
    if (L.plumeTier >= 1) {
        const mantleCount = L.plumeTier >= 2 ? 5 : 3;
        for (let i = 0; i < mantleCount; i++) {
            const frac = mantleCount === 1 ? 0.5 : i / (mantleCount - 1);
            const zM = L.halfL * (0.34 - frac * 0.96);
            const sM = torsoSpec.evalAtZ(zM);
            const wMantle = sM.rx * (1.42 - frac * 0.24);
            const hMantle = 0.20 * S;
            const mantleGeo = makeCurvedPatch(wMantle, hMantle, 0.016 * S, 2.4, 0.55, { segX: 6, segY: 3, oval: 0.72 });
            const mantleMesh = makeMesh(`ostrich_mantle_${i}`, mantleGeo, i === mantleCount - 1 ? matPlume : matPlumage);
            mantleMesh.position.set(0, sM.topY - 0.006 * S + i * 0.002 * S, zM);
            mantleMesh.rotation.set(-Math.PI * 0.5 + 0.14, 0, (rand() - 0.5) * 0.05);
            bodyPivot.add(mantleMesh);
            mantleGeo.dispose();
        }
    }

    // ---- 2. Tall S-Curved Neck & Feather Ruff Collar ----
    const neckRes = buildCreatureNeck(torsoSpec, bodyPivot, matSkin, {
        scale: S,
        name: 'ostrich_neck',
        zNeck: L.halfL * 0.78,
        neckH: L.neckH,
        neckFwd: L.neckFwd,
        rBase: 0.126 * S,
        rMid: 0.052 * S,
        rTip: 0.044 * S,
        craniumW: L.craniumW,
        craniumH: L.craniumH,
        boneCount: 3,
        limitsDeg: { x: [-38, 42], y: [-50, 50], z: [-24, 24] }
    });

    // Signature ostrich white/cream feather ruff collar at neck base
    const ruffCount = L.plumeTier >= 1 ? 10 : 6;
    const ruffBaseInfo = neckRes.evalNeckAt(0.06, 0);
    for (let i = 0; i < ruffCount; i++) {
        const ang = (i / ruffCount) * Math.PI * 2;
        const surfInfo = neckRes.evalNeckSurfaceAt(0.08, ang, -0.006 * S);
        const fLen = (L.plumeTier >= 1 ? 0.115 : 0.075) * S;
        const fGeo = makeFeatherGeo(fLen, 0.052 * S, 0.014 * S, {
            segL: 4, ringPts: 6, droop: 0.018 * S, style: 'avian_organic'
        });
        const ruffFeather = makeMesh(`ostrich_neck_ruff_${i}`, fGeo, matPlume);
        ruffFeather.position.set(...surfInfo.localPos);
        ruffFeather.rotation.set(0.75 + (rand() - 0.5) * 0.08, ang, 0);
        surfInfo.bone.add(ruffFeather);
        fGeo.dispose();
    }

    // Subtle dorsal neck down tufts along the slender neck
    if (L.plumeTier >= 2) {
        for (const [idx, uNeck] of [0.28, 0.52, 0.74].entries()) {
            const nInfo = neckRes.evalNeckAt(uNeck, -0.005 * S);
            const tuftGeo = makeFeatherGeo(0.065 * S, 0.026 * S, 0.010 * S, {
                segL: 3, ringPts: 5, droop: 0.010 * S, style: 'avian_organic'
            });
            const tuft = makeMesh(`ostrich_neck_tuft_${idx}`, tuftGeo, matPlume);
            tuft.position.set(...nInfo.localPos);
            tuft.rotation.set(-0.55, Math.PI, (rand() - 0.5) * 0.08);
            nInfo.bone.add(tuft);
            tuftGeo.dispose();
        }
    }

    // ---- 3. Sculpted Avian Head, Expressive Eyes & Flat Broad Ostrich Bill ----
    const headSpec = {
        headProfile: 'avian_raptor',
        headLen: L.headLen,
        craniumW: L.craniumW,
        craniumH: L.craniumH,
        snoutW: L.snoutW,
        snoutH: L.snoutH,
        snoutDrop: 0.010 * S
    };
    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckRes.tipBone, [0, 0, 0], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-35, 40], y: [-65, 65], z: [-25, 25] }
    }));
    const headOffset = makeBoneOffset(headPivot, 'head_offset', [0.06, 0, 0], [0, 0, 0], { isPreview: false });
    const headMesh = markNamedPart(makeMesh('ostrich_head', makeCreatureHeadLoft(headSpec), matSkin));
    headOffset.add(headMesh);

    const faceRes = buildCreatureFacialFeatures(
        headSpec, headMesh, headPivot,
        { skin: matSkin, primary: matBeak, trim: matPlume, horn: matBeak, nostril: matClaw },
        {
            faceHost: headOffset,
            archetypeRole: 'avian_raptor',
            irisColor: pal.eye,
            pupilShape: 'round',
            eyeRadius: 0.025 * S,
            hasArticulatedJaw: true,
            jawOpenRatio: 0.05
        }
    );

    // Broad, flat, rounded-tip ostrich bill (replaces narrow hooked raptor tip silhouette)
    const upperBillGeo = makeRoundedBox(L.snoutW * 1.12, L.snoutH * 0.56, L.headLen * 0.44, 0.012 * S, {
        segments: 2, smoothness: 2.4, taper: 0.72, taperAnchor: 'bottom'
    });
    const upperBill = markNamedPart(makeMesh('ostrich_upper_bill', upperBillGeo, matBeak));
    upperBill.position.set(0, -0.002 * S, L.headLen * 0.64);
    upperBill.rotation.set(0.06, 0, 0);
    headOffset.add(upperBill);
    upperBillGeo.dispose();

    const lowerBillHost = (faceRes && faceRes.jawHost) ? faceRes.jawHost : headOffset;
    const lowerBillGeo = makeRoundedBox(L.snoutW * 0.96, L.snoutH * 0.42, L.headLen * 0.36, 0.009 * S, {
        segments: 2, smoothness: 2.3
    });
    const lowerBill = makeMesh('ostrich_lower_bill', lowerBillGeo, matBeak);
    lowerBill.position.set(0, -0.022 * S, (faceRes && faceRes.jawHost) ? L.headLen * 0.48 : L.headLen * 0.60);
    lowerBillHost.add(lowerBill);
    lowerBillGeo.dispose();

    // Expressive vinyl crown crest fluff (plumeTier >= 2)
    if (L.plumeTier >= 2) {
        const crownPt = evalCreatureHeadPoint(headSpec, 0.32, 0, -0.006 * S);
        const crestCount = L.plumeTier >= 3 ? 5 : 3;
        for (let i = 0; i < crestCount; i++) {
            const spread = (i - (crestCount - 1) * 0.5) * 0.24;
            const cGeo = makeFeatherGeo((0.068 + (i % 2) * 0.018) * S, 0.020 * S, 0.008 * S, {
                segL: 3, ringPts: 5, droop: -0.012 * S, style: 'avian_organic'
            });
            const crest = makeMesh(`ostrich_crown_crest_${i}`, cGeo, i % 2 === 0 ? matPlume : matPlumage);
            crest.position.set(crownPt[0] + spread * 0.03 * S, crownPt[1], crownPt[2] - Math.abs(spread) * 0.02 * S);
            crest.rotation.set(-1.12 - Math.abs(spread) * 0.25, Math.PI + spread * 0.6, 0);
            headOffset.add(crest);
            cGeo.dispose();
        }
    }

    // ---- 4. Bipedal Digitigrade Legs, Feathered Drumsticks & 2-Toed Didactyl Feet ----
    const deg = Math.PI / 180;
    const restX = -20;
    const lowerX = 42;
    const ankleX = -22;
    const a1 = restX * deg;
    const a2 = (restX + lowerX) * deg;
    const a3 = (restX + lowerX + ankleX) * deg;
    const uFrac = 0.28, lFrac = 0.34, tFrac = 0.38;
    const cosSum = Math.cos(a1) * uFrac + Math.cos(a2) * lFrac + Math.cos(a3) * tFrac;
    const sLeg = torsoSpec.evalAtZ(L.legZ);
    const legOriginY = sLeg.cy - sLeg.ry * 0.22;
    const footClearY = 0.044 * S;
    const totalLegDrop = (L.hipY + legOriginY - footClearY) / Math.max(0.6, cosSum);
    const upperLegLen = totalLegDrop * uFrac;
    const lowerLegLen = totalLegDrop * lFrac;
    const tarsusLen = totalLegDrop * tFrac;
    const hipStanceX = sLeg.rx * 0.66;

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_r${side}`, matSkin, {
            digitigrade: true,
            upperLen: upperLegLen,
            lowerLen: lowerLegLen,
            tarsusLen,
            rTop: 0.095 * S,
            rJoint: 0.046 * S,
            rEnd: 0.028 * S,
            chubbyFlare: 0.14,
            profile: 'anatomical_leg',
            isLeg: true,
            origin: [sgn * hipStanceX, legOriginY, L.legZ],
            restAngleXDeg: restX,
            lowerBendXDeg: lowerX,
            ankleBendXDeg: ankleX,
            upperBoneName: `leg_r${side}_pivot`,
            lowerBoneName: `shin_r${side}_pivot`,
            ankleBoneName: `ankle_r${side}_pivot`,
            parent: bodyPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);
        registerJoint(leg.ankleBone, leg.jointSpecs.ankle);

        // Plump feathered upper thigh drumstick cuff
        const thighCuffGeo = makeConformedLimbCuff(leg, {
            segment: 'upper',
            yStartFrac: 0.0,
            yEndFrac: 0.94,
            clearance: 0.018 * S,
            flareTop: 0.024 * S,
            flareBot: 0.008 * S,
            radialSeg: 12
        });
        const thighCuff = markNamedPart(makeMesh(`ostrich_thigh_plumage_${side}`, thighCuffGeo, matPlumage));
        leg.upperAttachFrame.add(thighCuff);
        thighCuffGeo.dispose();

        // Subtle anterior scaly tarsus guard plates on lower ankle shin
        const scuteGeo = makeRoundedBox(0.024 * S, tarsusLen * 0.68, 0.012 * S, 0.005 * S, 1, 2.2);
        const scute = makeMesh(`ostrich_tarsus_scute_${side}`, scuteGeo, matClaw);
        scute.position.set(0, -tarsusLen * 0.48, 0.026 * S);
        leg.ankleAttachFrame.add(scute);
        scuteGeo.dispose();

        // Asymmetric Hero Accent: Wildlife GPS ankle tracker band on right ankle (plumeTier >= 2)
        if (side === 'r' && L.plumeTier >= 2) {
            const bandGeo = makeLatheProfile([
                [0.032 * S, -0.026 * S], [0.039 * S, -0.022 * S],
                [0.039 * S, 0.022 * S], [0.032 * S, 0.026 * S],
                [0.032 * S, -0.026 * S]
            ], 12);
            const trackerBand = makeMesh('ostrich_tracker_band_r', bandGeo, matLeather);
            trackerBand.position.set(0, -tarsusLen * 0.72, 0);
            leg.ankleAttachFrame.add(trackerBand);
            bandGeo.dispose();

            const podGeo = makeRoundedBox(0.028 * S, 0.044 * S, 0.024 * S, 0.006 * S, 1, 2.4);
            const trackerPod = makeMesh('ostrich_tracker_pod_r', podGeo, matBrass);
            trackerPod.position.set(-0.040 * S, -tarsusLen * 0.72, 0.008 * S);
            leg.ankleAttachFrame.add(trackerPod);
            podGeo.dispose();

            const ledGeo = makeRoundedBox(0.012 * S, 0.012 * S, 0.008 * S, 0.004 * S, 1, 2.4);
            const trackerLed = makeMesh('ostrich_tracker_led_r', ledGeo, matBeacon);
            trackerLed.position.set(-0.052 * S, -tarsusLen * 0.72, 0.010 * S);
            leg.ankleAttachFrame.add(trackerLed);
            ledGeo.dispose();
        }

        // Sculpted 2-toed didactyl ostrich foot (large inner hoof-claw toe + smaller outer toe)
        const footGrp = makeGroup(`ostrich_foot_${side}`);
        footGrp.position.set(...leg.footLocalPos);
        footGrp.rotation.set(...leg.footWorldFlatRot);
        leg.ankleBone.add(footGrp);

        const heelGeo = makeRoundedBox(0.068 * S, 0.042 * S, 0.072 * S, 0.016 * S, 2, 2.3);
        const heel = makeMesh(`ostrich_heel_${side}`, heelGeo, matSkin);
        heel.position.set(0, -0.020 * S, 0.006 * S);
        footGrp.add(heel);
        heelGeo.dispose();

        // Large inner main toe (toward centerline: -sgn * X)
        const innerToeGeo = makeRoundedBox(0.046 * S, 0.036 * S, 0.145 * S, 0.014 * S, {
            segments: 2, smoothness: 2.3, taper: 0.82
        });
        const innerToe = makeMesh(`ostrich_inner_toe_${side}`, innerToeGeo, matSkin);
        innerToe.position.set(-sgn * 0.018 * S, -0.022 * S, 0.088 * S);
        innerToe.rotation.set(0, -sgn * 0.08, 0);
        footGrp.add(innerToe);
        innerToeGeo.dispose();

        const innerClawGeo = makeRoundedBox(0.038 * S, 0.030 * S, 0.048 * S, 0.010 * S, {
            segments: 1, smoothness: 2.2, taper: 0.65
        });
        const innerClaw = makeMesh(`ostrich_inner_claw_${side}`, innerClawGeo, matClaw);
        innerClaw.position.set(-sgn * 0.023 * S, -0.025 * S, 0.168 * S);
        innerClaw.rotation.set(0.14, -sgn * 0.08, 0);
        footGrp.add(innerClaw);
        innerClawGeo.dispose();

        // Smaller outer balancing toe (+sgn * X)
        const outerToeGeo = makeRoundedBox(0.034 * S, 0.030 * S, 0.105 * S, 0.011 * S, {
            segments: 2, smoothness: 2.3, taper: 0.78
        });
        const outerToe = makeMesh(`ostrich_outer_toe_${side}`, outerToeGeo, matSkin);
        outerToe.position.set(sgn * 0.034 * S, -0.024 * S, 0.068 * S);
        outerToe.rotation.set(0, sgn * 0.28, 0);
        footGrp.add(outerToe);
        outerToeGeo.dispose();

        const outerClawGeo = makeRoundedBox(0.024 * S, 0.022 * S, 0.032 * S, 0.008 * S, 1, 2.2);
        const outerClaw = makeMesh(`ostrich_outer_claw_${side}`, outerClawGeo, matClaw);
        outerClaw.position.set(sgn * 0.048 * S, -0.026 * S, 0.122 * S);
        outerClaw.rotation.set(0.14, sgn * 0.28, 0);
        footGrp.add(outerClaw);
        outerClawGeo.dispose();
    }

    // ---- 5. Articulated Z-Fold Feathered Display Wings ----
    let wingSpanEst = 0;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const sWing = torsoSpec.evalAtZ(L.halfL * 0.22);
        const wingChain = makeBackMountWingChain(side, bodyPivot, {
            space: 'creature_body',
            wingType: 'avian',
            scale: S,
            scapulaPos: [sgn * (sWing.rx * 0.84), sWing.cy + sWing.ry * 0.24, L.halfL * 0.22],
            humerusLength: L.humerusLen,
            radiusLength: L.radiusLen,
            manusLength: L.manusLen,
            foldAmount: L.wingFold
        });

        if (L.plumeTier >= 1) {
            buildAvianWingPlumage(wingChain, {
                primary: matPlume,
                covert: matPlumage,
                tip: matPlume,
                frame: matPlumage
            }, {
                scale: S,
                style: 'avian_organic',
                scapularCount: 3,
                secondaryCount: L.plumeTier >= 2 ? 5 : 4,
                primaryCount: L.plumeTier >= 2 ? 5 : 4,
                chordScale: 0.92
            });
        } else {
            // Compact juvenile wing buds for compact_min silhouette
            const budGeo = makeFeatherGeo(0.24 * S, 0.11 * S, 0.026 * S, {
                segL: 4, ringPts: 6, droop: 0.02 * S, side, style: 'avian_organic'
            });
            const bud = makeMesh(`ostrich_wing_bud_${side}`, budGeo, matPlumage);
            bud.position.set(0, 0, 0);
            bud.rotation.set(0.12, sgn * 0.22, -sgn * 0.18);
            wingChain.elbowHost.add(bud);
            budGeo.dispose();
        }

        if (side === 'l') {
            const tipWorldX = Math.abs(wingChain.jointPositionsInHub[3][0]);
            wingSpanEst = Math.max(sWing.rx * 2.2, tipWorldX * 2.0 + 0.18 * S);
        }
    }

    // ---- 6. Fluffy Plumed Tail Fan ----
    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matPlume, {
        scale: S,
        style: 'terrestrial',
        name: 'ostrich_tail',
        zAttach: -L.halfL * 0.80,
        points: [[0, 0, 0], [0, -0.04 * S, -0.13 * S], [0, -0.15 * S, -0.24 * S]],
        radii: [0.082 * S, 0.064 * S, 0.032 * S],
        boneCount: 2,
        bonePrefix: 'tail',
        limitsDeg: { x: [-28, 32], y: [-35, 35], z: [-18, 18] }
    });
    for (const b of tailRes.bones) {
        registerJoint(b, {
            role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'],
            limitsDeg: { x: [-25, 30], y: [-35, 35] }
        });
    }

    const tailFanCount = L.plumeTier >= 2 ? 7 : (L.plumeTier >= 1 ? 5 : 3);
    for (let i = 0; i < tailFanCount; i++) {
        const norm = tailFanCount === 1 ? 0 : (i / (tailFanCount - 1)) * 2 - 1;
        const pLen = (0.24 - Math.abs(norm) * 0.04) * S;
        const pGeo = makeFeatherGeo(pLen, 0.064 * S, 0.015 * S, {
            segL: 4, ringPts: 6, droop: 0.055 * S, style: 'avian_organic'
        });
        const plumeMesh = makeMesh(`ostrich_tail_plume_${i}`, pGeo, matPlume);
        const yStagger = ((i % 2 === 0 ? 1 : -1) * 0.008 + (1 - Math.abs(norm)) * 0.012) * S;
        plumeMesh.position.set(norm * 0.042 * S, yStagger, -0.01 * S);
        plumeMesh.rotation.set(-0.32, Math.PI + norm * 0.52, norm * 0.16);
        tailRes.tipBone.add(plumeMesh);
        pGeo.dispose();
    }

    // ---- 7. Ceremonial / Courier Savanna Harness (plumeTier >= 3) ----
    if (L.plumeTier >= 3) {
        const padGeo = makeConformedSaddlePad(torsoSpec, -0.16 * S, 0.18 * S, {
            thickness: 0.020 * S, clearance: 0.008 * S, spanAngleDeg: 118
        });
        const saddleBlanket = markNamedPart(makeMesh('ostrich_courier_blanket', padGeo, matHarness));
        bodyPivot.add(saddleBlanket);
        padGeo.dispose();

        // Leather chest strap connecting saddle blanket around front keel
        const chestStrapPts = [
            torsoSpec.evalSurfaceAt(0.16 * S, 1.15, 0.014 * S),
            torsoSpec.evalSurfaceAt(L.halfL * 0.64, 0.85, 0.014 * S),
            torsoSpec.evalSurfaceAt(L.halfL * 0.78, Math.PI * 0.5, 0.016 * S),
            torsoSpec.evalSurfaceAt(L.halfL * 0.86, Math.PI, 0.018 * S),
            torsoSpec.evalSurfaceAt(L.halfL * 0.78, -Math.PI * 0.5, 0.016 * S),
            torsoSpec.evalSurfaceAt(L.halfL * 0.64, -0.85, 0.014 * S),
            torsoSpec.evalSurfaceAt(0.16 * S, -1.15, 0.014 * S)
        ];
        const chestStrapGeo = makeTaperedTube(chestStrapPts, 0.016 * S, 18, 8, { profile: 'strap', aspect: 0.45 });
        bodyPivot.add(makeMesh('ostrich_chest_strap', chestStrapGeo, matLeather));
        chestStrapGeo.dispose();

        // Brass chest medallion + tribal decal + glowing lantern core
        const chestPt = torsoSpec.evalSurfaceAt(L.halfL * 0.84, Math.PI, 0.020 * S);
        const medGeo = makeLatheProfile([
            [0, -0.010 * S], [0.056 * S, -0.010 * S],
            [0.060 * S, 0.0], [0.052 * S, 0.012 * S], [0, 0.012 * S]
        ], 16);
        const medallion = markNamedPart(makeMesh('ostrich_chest_medallion', medGeo, matBrass));
        medallion.position.set(chestPt[0], chestPt[1] + 0.04 * S, chestPt[2] + 0.02 * S);
        medallion.rotation.set(Math.PI * 0.5, 0, 0);
        bodyPivot.add(medallion);
        medGeo.dispose();

        mountSurfaceDecal('ostrich_medallion_art', medallion, matMedallionDecal, [0.092 * S, 0.092 * S], {
            face: '+y', shape: 'circle', surfaceOffset: 0.0045
        });

        const charmGeo = makeRoundedBox(0.026 * S, 0.036 * S, 0.026 * S, 0.008 * S, 1, 2.4);
        const charm = makeMesh('ostrich_chest_gem', charmGeo, matBeacon);
        charm.position.set(chestPt[0], chestPt[1] - 0.018 * S, chestPt[2] + 0.028 * S);
        bodyPivot.add(charm);
        charmGeo.dispose();

        // Asymmetric rolled courier parcel on right flank
        buildSaddleBedroll('ostrich_courier_roll_r', torsoSpec, {
            cloth: matPlume, strap: matLeather, buckle: matBrass
        }, {
            scale: S, zCenter: -0.10 * S, placement: 'flank_longitudinal', side: 'r',
            radius: 0.046 * S, length: 0.24 * S, parent: bodyPivot
        });
    }

    // ---- 8. Sockets & Analytical Colliders ----
    const seatPt = torsoSpec.evalSurfaceAt(0.02 * S, 0, 0.028 * S);
    addSocket('rider_seat', bodyPivot, seatPt, [0, 0, 0], { accepts: ['character_rider'] });
    addSocket('saddlebag_r', bodyPivot, torsoSpec.evalSurfaceAt(-0.08 * S, -Math.PI * 0.52, 0.022 * S), [0, -Math.PI * 0.5, 0], {
        accepts: ['prop_small', 'pickup']
    });
    const headTopPt = evalCreatureHeadPoint(headSpec, 0.30, 0, 0.016 * S);
    addSocket('head_top', headOffset, headTopPt, [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', lowerBillHost, [0, -0.008 * S, (faceRes && faceRes.jawHost) ? L.headLen * 0.66 : L.headLen * 0.86], [0, 0, 0], {
        accepts: ['vfx_breath']
    });

    addAutoCollider(torsoMesh, { name: 'col_ostrich_body', type: 'capsule', parentNode: bodyPivot, layer: 'creature', axis: 'z', pad: 0.02 * S });
    addAutoCollider(neckRes.neckRig.mesh, { name: 'col_ostrich_neck', type: 'capsule', parentNode: neckRes.neckPivot, layer: 'creature', axis: 'y', pad: 0.015 * S });
    addAutoCollider(animGroup, { name: 'col_ostrich_bounds', type: 'box', parentNode: animGroup, layer: 'creature' });

    const legLengthMetric = Number((L.hipY + legOriginY - footClearY).toFixed(4));
    const hockHeightMetric = Number((tarsusLen + footClearY).toFixed(4));

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {
            legLength: legLengthMetric,
            frontLegLength: legLengthMetric,
            rearLegLength: legLengthMetric,
            hipHeight: Number(L.hipY.toFixed(4)),
            axleSpan: Number((hipStanceX * 2).toFixed(4)),
            hockHeight: hockHeightMetric,
            wingSpan: Number(wingSpanEst.toFixed(4))
        }
    });
}