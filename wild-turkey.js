// Asset: wild_turkey | Pack: animal_wild | OpenPoly3D V1.0 Recipe
// Ground-strutting stylized vinyl turkey with 3-stage Z-fold avian wings,
// 2-tier sculpted tail fan, S-curved neck with snood/wattle/caruncles, and bipedal talon legs.

export const meta = {
    id: 'wild_turkey',
    name: 'Wild Strutting Turkey',
    pack: 'animal_wild',
    archetype: 'creature_mount',
    rigClass: 'aquatic_flyer',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'ground', clearanceRadius: 0.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['ground_bird', 'strut_display', 'wing_flap', 'farm_wildlife'],
    sceneTags: ['turkey', 'bird', 'poultry', 'wildlife', 'farm', 'autumn', 'harvest', 'vinyl_chibi'],
    region: ['north_america'],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'bronze_wild', options: ['bronze_wild', 'royal_palm', 'bourbon_red', 'autumn_gold'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        tailFanSpread: { type: 'number', group: 'proportion', default: 1.0, min: 0.55, max: 1.25, step: 0.1 },
        wingFold: { type: 'number', group: 'proportion', default: 0.55, min: 0.15, max: 0.85, step: 0.1 },
        accessoryStyle: { type: 'select', group: 'structure', default: 'harvest_ribbon', options: ['none', 'harvest_ribbon', 'pilgrim_hat'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Bronze Gobbler', values: { colorway: 'bronze_wild', accentColor: '', tailFanSpread: 1.0, wingFold: 0.55, accessoryStyle: 'harvest_ribbon', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Foraging Hen', values: { colorway: 'bourbon_red', accentColor: '', tailFanSpread: 0.55, wingFold: 0.85, accessoryStyle: 'none', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Harvest Tom', values: { colorway: 'bronze_wild', accentColor: '', tailFanSpread: 1.25, wingFold: 0.25, accessoryStyle: 'pilgrim_hat', nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Lantern Harvest Night', values: { colorway: 'autumn_gold', accentColor: '#FF9E2C', tailFanSpread: 1.05, wingFold: 0.45, accessoryStyle: 'harvest_ribbon', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Royal Palm Display', values: { colorway: 'royal_palm', accentColor: '#D4A24C', tailFanSpread: 1.15, wingFold: 0.15, accessoryStyle: 'pilgrim_hat', nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['farm_rooster', 'harvest_pumpkin_cart', 'red_barn_coop', 'autumn_scarecrow'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset, makeOffsetGroup,
        createCreatureTorsoSpec, buildCreatureNeck, makeCreatureHeadLoft, buildCreatureFacialFeatures,
        makeBackMountWingChain, buildAvianWingPlumage, makeFeatherGeo,
        makeSkinnedLimb, makeConformedLimbCuff, makeSculptedPawOrHoof,
        makeRoundedBox, makeLatheProfile, makeTaperedTube, makeCurvedPatch, makeSmoothBlob,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['bronze_wild', 'royal_palm', 'bourbon_red', 'autumn_gold'], 'bronze_wild');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const tailFanSpread = clamp(options.tailFanSpread, 0.55, 1.25, 1.0);
    const wingFold = clamp(options.wingFold, 0.15, 0.85, 0.55);
    const accessoryStyle = pick(options.accessoryStyle, ['none', 'harvest_ribbon', 'pilgrim_hat'], 'harvest_ribbon');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, tailFanSpread, wingFold, accessoryStyle, nightMode, scale: S });

    const PALETTES = {
        bronze_wild: { body: '#4D3224', covert: '#8C4E28', tip: '#E8CFA8', dark: '#241914', neck: '#7E8E9E', wattle: '#C93B4B', beak: '#D6A156', ribbon: '#B83A2D', glow: '#FF9E2C' },
        royal_palm: { body: '#ECE6DA', covert: '#2B2B30', tip: '#F8F4EC', dark: '#1C1D22', neck: '#7A92AD', wattle: '#D13B4A', beak: '#DDA960', ribbon: '#2F6FD6', glow: '#FFAE42' },
        bourbon_red: { body: '#9B4226', covert: '#C46834', tip: '#F4E8D6', dark: '#4A2116', neck: '#8C8A99', wattle: '#C93446', beak: '#D9A052', ribbon: '#3B8C5A', glow: '#FFB03B' },
        autumn_gold: { body: '#7A4322', covert: '#C9852E', tip: '#F6E0B5', dark: '#2E1E14', neck: '#7E8899', wattle: '#D13E48', beak: '#E0AA50', ribbon: '#C93B4B', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.bronze_wild;
    const glowHex = resolveHex(accentColor, pal.glow);
    const ribbonHex = resolveHex(accentColor, pal.ribbon);

    const L = strictLayout({
        S,
        bodyLen: 0.48 * S,
        halfL: 0.24 * S,
        chestRx: 0.175 * S,
        chestRy: 0.165 * S,
        hipY: 0.34 * S,
        legOriginY: -0.05 * S,
        legSpreadX: 0.072 * S,
        legZ: -0.015 * S,
        thighLen: 0.125 * S,
        tarsusLen: 0.155 * S,
        rThighTop: 0.044 * S,
        rKnee: 0.022 * S,
        rTarsusEnd: 0.014 * S,
        neckH: 0.21 * S,
        neckFwd: 0.095 * S,
        headLen: 0.165 * S,
        craniumW: 0.092 * S,
        craniumH: 0.088 * S,
        humerusLen: 0.145 * S,
        radiusLen: 0.155 * S,
        manusLen: 0.125 * S,
        tailRadius: (0.26 + 0.14 * tailFanSpread) * S,
        tailPitchRad: -0.18 - 0.56 * ((tailFanSpread - 0.55) / 0.70),
        tailFanSpread,
        wingFold
    });

    const matBody = makeMat('mat_turkey_body', 'primary_surface', { color: pal.body, roughness: 0.68, metalness: 0.04, microKind: 'cloth_fold', aoMode: 'warm' });
    const matCovert = makeMat('mat_turkey_covert', 'secondary_trim', { color: pal.covert, roughness: 0.54, metalness: 0.14, microKind: 'cloth_fold', aoMode: 'warm' });
    const matTip = makeMat('mat_turkey_tip', 'cloth_accent', { color: pal.tip, roughness: 0.74, metalness: 0.02, aoMode: 'warm' });
    const matDark = makeMat('mat_turkey_dark', 'secondary_trim', { color: pal.dark, roughness: 0.78, metalness: 0.04, microKind: 'cloth_fold' });
    const matNeck = makeMat('mat_turkey_neck', 'organic_skin', { color: pal.neck, roughness: 0.46, metalness: 0.03, aoMode: 'warm' });
    const matWattle = makeMat('mat_turkey_wattle', 'organic_skin', { color: pal.wattle, roughness: 0.36, metalness: 0.04, aoMode: 'warm' });
    const matBeakLegs = makeMat('mat_turkey_beak_legs', 'wood_natural', { color: pal.beak, roughness: 0.52, metalness: 0.04, microKind: 'horn_bone' });
    const matRibbon = makeMat('mat_turkey_ribbon', 'cloth_accent', { color: ribbonHex, roughness: 0.66, metalness: 0.02, microKind: 'cloth' });
    const matBrass = makeMat('mat_turkey_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88 });
    const matGlow = makeMat('mat_turkey_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const decalBadgeMat = makeCanvasDecal('mat_turkey_tag_decal', (ctx, w, h) => {
        ctx.fillStyle = '#D4A24C';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#6E4726';
        ctx.lineWidth = w * 0.06;
        ctx.stroke();
        ctx.fillStyle = '#3B2314';
        ctx.font = `bold ${Math.round(w * 0.26)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('FARM', w * 0.5, h * 0.42, w * 0.72);
        ctx.font = `bold ${Math.round(w * 0.22)}px sans-serif`;
        ctx.fillText('#01', w * 0.5, h * 0.68, w * 0.72);
    }, { size: 256, clipCircle: true, roughness: 0.34, metalness: 0.35 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.bronze_wild;
        const gHex = rHex(applied.accentColor, p.glow);
        const rColor = rHex(applied.accentColor, p.ribbon);
        if (matByName.mat_turkey_body) matByName.mat_turkey_body.color.set(p.body);
        if (matByName.mat_turkey_covert) matByName.mat_turkey_covert.color.set(p.covert);
        if (matByName.mat_turkey_tip) matByName.mat_turkey_tip.color.set(p.tip);
        if (matByName.mat_turkey_dark) matByName.mat_turkey_dark.color.set(p.dark);
        if (matByName.mat_turkey_neck) matByName.mat_turkey_neck.color.set(p.neck);
        if (matByName.mat_turkey_wattle) matByName.mat_turkey_wattle.color.set(p.wattle);
        if (matByName.mat_turkey_beak_legs) matByName.mat_turkey_beak_legs.color.set(p.beak);
        if (matByName.mat_turkey_ribbon) matByName.mat_turkey_ribbon.color.set(rColor);
        if (matByName.mat_turkey_glow) {
            matByName.mat_turkey_glow.color.set(gHex);
            setDayEmissive(matByName.mat_turkey_glow, gHex, 0.18);
            setNightEmissive(matByName.mat_turkey_glow, gHex, 1.55);
        }
    });

    // ---- 1. Root Body Pivot & Proud Chest Offset ----
    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-18, 22], y: [-30, 30], z: [-18, 18] }
    }));
    const bodyOffset = makeBoneOffset(bodyPivot, 'body_offset', [-0.20, 0, 0], [0, 0, 0], { isPreview: false });

    const torsoSpec = createCreatureTorsoSpec(L.bodyLen, L.chestRx, L.chestRy, 0.88, 0.72, 0.018 * S, {
        dorsalRidge: 0.02, sternalKeel: 0.14, bellyFlat: 0.04
    });
    const torsoMesh = markNamedPart(makeMesh('turkey_torso', torsoSpec.makeTorsoGeo({ tubularSeg: 18, radialSeg: 16 }), matBody));
    bodyOffset.add(torsoMesh);

    const sFront = torsoSpec.evalAtZ(L.halfL * 0.42);
    const sMid = torsoSpec.evalAtZ(0);
    const sRear = torsoSpec.evalAtZ(-L.halfL * 0.68);

    // Sculpted puffed breast plumage cushion & light ventral countershading
    const breastPatchGeo = makeCurvedPatch(sFront.rx * 1.48, L.bodyLen * 0.36, 0.014 * S, 1 / (sFront.rx * 1.05), 0.85 / L.bodyLen, { oval: 0.90 });
    const breastPatch = makeMesh('turkey_breast_plumage', breastPatchGeo, matCovert);
    breastPatch.position.set(0, sFront.cy - 0.015 * S, L.halfL * 0.86);
    bodyOffset.add(breastPatch);
    breastPatchGeo.dispose();

    const bellyPatchGeo = makeCurvedPatch(sMid.rx * 1.25, L.bodyLen * 0.56, 0.010 * S, 1 / (sMid.rx * 1.06), 0, { oval: 0.86 });
    const bellyPatch = makeMesh('turkey_belly_patch', bellyPatchGeo, matDark);
    bellyPatch.rotation.x = Math.PI * 0.5;
    bellyPatch.position.set(0, sMid.botY + 0.005 * S, -0.01 * S);
    bodyOffset.add(bellyPatch);
    bellyPatchGeo.dispose();

    // Asymmetric wild turkey chest beard (bristle tuft)
    const beardGeo = makeTaperedTube(
        [[0.012 * S, sFront.cy - 0.025 * S, L.halfL * 0.84], [0.020 * S, sFront.cy - 0.075 * S, L.halfL * 0.96], [0.026 * S, sFront.cy - 0.125 * S, L.halfL * 0.93]],
        [0.014 * S, 0.012 * S, 0.004 * S], 8, 6
    );
    bodyOffset.add(makeMesh('turkey_chest_beard', beardGeo, matDark));
    beardGeo.dispose();

    // Back saddle capelet feathers for top-down & back-3/4 silhouette richness
    const saddleGeo = makeCurvedPatch(sMid.rx * 1.56, L.bodyLen * 0.52, 0.012 * S, 1 / (sMid.rx * 1.02), 0, { oval: 0.88 });
    const saddleMesh = makeMesh('turkey_back_mantle', saddleGeo, matCovert);
    saddleMesh.rotation.x = -Math.PI * 0.5;
    saddleMesh.position.set(0, sMid.topY - 0.006 * S, -0.02 * S);
    bodyOffset.add(saddleMesh);
    saddleGeo.dispose();

    // ---- 2. S-Curved Skinned Neck, Caruncles & Head ----
    const neck = buildCreatureNeck(torsoSpec, bodyOffset, matNeck, {
        scale: S, zNeck: L.halfL * 0.78, embedChest: 0.045 * S, embedHead: 0.022 * S,
        neckH: L.neckH, neckFwd: L.neckFwd,
        rBase: L.chestRy * 0.46, rMid: 0.048 * S, rTip: 0.036 * S,
        craniumW: L.craniumW, craniumH: L.craniumH, boneCount: 3,
        name: 'turkey_neck', pivotName: 'neck_pivot', bonePrefix: 'neck'
    });
    markNamedPart(neck.neckPivot);

    // Sculpted red caruncle bumps along lower-mid throat & neck collar
    const caruncleSpecs = [
        [0.24, Math.PI, 0.018 * S],
        [0.36, Math.PI - 0.52, 0.015 * S],
        [0.36, Math.PI + 0.52, 0.015 * S],
        [0.52, Math.PI, 0.014 * S],
        [0.64, Math.PI - 0.45, 0.012 * S],
        [0.64, Math.PI + 0.45, 0.012 * S]
    ];
    for (let i = 0; i < caruncleSpecs.length; i++) {
        const [u, ang, rCaruncle] = caruncleSpecs[i];
        const pt = neck.evalNeckSurfaceAt(u, ang, -rCaruncle * 0.25);
        const cGeo = makeSmoothBlob(rCaruncle, { wSeg: 8, hSeg: 6, amp: 0.08, seed: 40 + i });
        const cMesh = makeMesh(`turkey_caruncle_${i}`, cGeo, matWattle);
        cMesh.position.set(pt.localPos[0], pt.localPos[1], pt.localPos[2]);
        pt.bone.add(cMesh);
        cGeo.dispose();
    }

    const headPivot = markNamedPart(makeBonePivot('head_pivot', neck.tipBone, neck.headAnchorLocal, {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-25, 25], y: [-45, 45], z: [-18, 18] }
    }));
    const headSpec = {
        headProfile: 'avian_raptor', headLen: L.headLen,
        craniumW: L.craniumW, craniumH: L.craniumH,
        snoutW: 0.044 * S, snoutH: 0.036 * S, snoutDrop: 0.018 * S
    };
    const headMesh = markNamedPart(makeMesh('turkey_head', makeCreatureHeadLoft(headSpec), matNeck));
    headPivot.add(headMesh);
    const face = buildCreatureFacialFeatures(headSpec, headMesh, headPivot, {
        skin: matNeck, primary: matBeakLegs, trim: matBeakLegs, horn: matBeakLegs
    }, { archetypeRole: 'avian_raptor', irisColor: '#2B1D14', pupilShape: 'round' });

    // Iconic asymmetrical crimson snood draping over the upper beak (+X bias)
    const snoodGeo = makeTaperedTube(
        [[0, 0.034 * S, 0.064 * S], [0.008 * S, 0.026 * S, 0.118 * S], [0.018 * S, -0.018 * S, 0.132 * S], [0.022 * S, -0.056 * S, 0.124 * S]],
        [0.012 * S, 0.014 * S, 0.011 * S, 0.006 * S], 10, 7
    );
    headPivot.add(markNamedPart(makeMesh('turkey_snood', snoodGeo, matWattle)));
    snoodGeo.dispose();

    // Fleshy crimson throat wattle hanging under chin/jaw
    const wattleGeo = makeLatheProfile([
        [0, 0], [0.014 * S, 0.006 * S], [0.022 * S, 0.028 * S], [0.017 * S, 0.056 * S], [0.008 * S, 0.072 * S], [0, 0.076 * S]
    ], 10, [0.85, 1.0, 1.15]);
    const wattleMesh = markNamedPart(makeMesh('turkey_wattle', wattleGeo, matWattle));
    wattleMesh.position.set(0, -0.076 * S, 0.056 * S);
    wattleMesh.rotation.x = 0.18;
    headPivot.add(wattleMesh);
    wattleGeo.dispose();

    // ---- 3. 3-Stage Z-Fold Avian Wings (Creature Space: +X = Left, -X = Right) ----
    const wingChains = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const wingChain = makeBackMountWingChain(side, bodyOffset, {
            space: 'creature_body',
            wingType: 'avian',
            scale: S,
            scapulaPos: [sgn * (sFront.rx * 0.86), sFront.cy + sFront.ry * 0.12, L.halfL * 0.24],
            humerusLength: L.humerusLen,
            radiusLength: L.radiusLen,
            manusLength: L.manusLen,
            foldAmount: L.wingFold
        });
        markNamedPart(wingChain.shoulderPivot);
        markNamedPart(wingChain.elbowPivot);
        buildAvianWingPlumage(wingChain, {
            primary: matBody,
            covert: matCovert,
            tip: matTip,
            frame: matDark
        }, {
            scale: S,
            style: 'avian_organic',
            scapularCount: 4,
            secondaryCount: 5,
            primaryCount: 5,
            chordScale: 0.92
        });
        wingChains[side] = wingChain;
    }

    // ---- 4. Iconic 2-Tier Sculpted Tail Fan ----
    const tailPivot = markNamedPart(makeBonePivot('tail_pivot', bodyOffset, [0, sRear.cy + 0.025 * S, -L.halfL * 0.76], {
        role: 'tail_fan', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'],
        limitsDeg: { x: [-40, 32], y: [-24, 24] }
    }));
    const tailOffset = makeOffsetGroup(tailPivot, 'tail_offset', [L.tailPitchRad, 0, 0], [0, 0, 0]);

    // Rump cushion hiding feather quills cleanly inside croup
    const rumpGeo = makeSmoothBlob(0.082 * S, { wSeg: 10, hSeg: 8, amp: 0.05, scaleX: 1.25, scaleY: 0.92, scaleZ: 0.85, seed: 12 });
    const rumpMesh = makeMesh('turkey_tail_rump', rumpGeo, matBody);
    rumpMesh.position.set(0, 0.012 * S, -0.015 * S);
    tailOffset.add(rumpMesh);
    rumpGeo.dispose();

    // Outer primary fan: 11 wide overlapping sculpted feathers
    const outerCount = 11;
    const maxSpreadRad = (0.58 + 0.72 * ((L.tailFanSpread - 0.55) / 0.70));
    for (let i = 0; i < outerCount; i++) {
        const u = (i / (outerCount - 1)) * 2 - 1;
        const rollAngle = u * maxSpreadRad;
        const lenFactor = 1.0 - 0.14 * (u * u);
        const fLen = L.tailRadius * lenFactor;
        const fWidth = 0.074 * S;
        const fGeo = makeFeatherGeo(fLen, fWidth, 0.012 * S, {
            segL: 5, ringPts: 6, droop: 0.04, side: u >= 0 ? 'l' : 'r', tipSharpness: 0.25, style: 'avian_organic'
        });
        const fMat = (i % 2 === 0) ? matBody : matCovert;
        const fMesh = makeMesh(`turkey_tail_primary_${i}`, fGeo, fMat);
        // Orient +Z feather radially upward (+Y) in the fan plane, stepped slightly in Z to prevent Z-fighting
        fMesh.rotation.order = 'ZYX';
        fMesh.rotation.x = -Math.PI * 0.5 + 0.06;
        fMesh.rotation.z = -rollAngle;
        const zStep = (i % 2 === 0 ? -0.008 : -0.015) * S - Math.abs(u) * 0.010 * S;
        fMesh.position.set(Math.sin(rollAngle) * 0.025 * S, Math.cos(rollAngle) * 0.025 * S, zStep);
        tailOffset.add(fMesh);
        fGeo.dispose();

        // Cream/buff scalloped tip band on outer fan feathers
        const tipGeo = makeRoundedBox(fWidth * 0.78, 0.036 * S, 0.014 * S, 0.005 * S, 2);
        const tipMesh = makeMesh(`turkey_tail_tip_${i}`, tipGeo, matTip);
        tipMesh.rotation.order = 'ZYX';
        tipMesh.rotation.z = -rollAngle;
        tipMesh.rotation.x = 0.06;
        const tipDist = fLen * 0.90;
        tipMesh.position.set(Math.sin(rollAngle) * tipDist, Math.cos(rollAngle) * tipDist, zStep + 0.002 * S);
        tailOffset.add(tipMesh);
        tipGeo.dispose();
    }

    // Inner covert fan: 7 shorter iridescent feathers stepped proudly in front of primaries
    const innerCount = 7;
    for (let i = 0; i < innerCount; i++) {
        const u = (i / (innerCount - 1)) * 2 - 1;
        const rollAngle = u * maxSpreadRad * 0.82;
        const fLen = L.tailRadius * (0.62 - 0.10 * (u * u));
        const fGeo = makeFeatherGeo(fLen, 0.066 * S, 0.011 * S, {
            segL: 4, ringPts: 6, droop: 0.05, side: u >= 0 ? 'l' : 'r', tipSharpness: 0.30, style: 'avian_organic'
        });
        const fMesh = makeMesh(`turkey_tail_covert_${i}`, fGeo, i % 2 === 0 ? matCovert : matDark);
        fMesh.rotation.order = 'ZYX';
        fMesh.rotation.x = -Math.PI * 0.5 + 0.12;
        fMesh.rotation.z = -rollAngle;
        const zStep = (0.012 + (i % 2 === 0 ? 0.006 : 0)) * S;
        fMesh.position.set(Math.sin(rollAngle) * 0.022 * S, Math.cos(rollAngle) * 0.022 * S, zStep);
        tailOffset.add(fMesh);
        fGeo.dispose();
    }

    // ---- 5. Sturdy Bipedal Avian Legs, Drumsticks, Spurs & Three-Toed Feet ----
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`turkey_leg_${side}`, matBeakLegs, {
            upperLen: L.thighLen,
            lowerLen: L.tarsusLen,
            rTop: L.rThighTop,
            rJoint: L.rKnee,
            rEnd: L.rTarsusEnd,
            radialSeg: 10,
            rings: 10,
            origin: [sgn * L.legSpreadX, L.legOriginY, L.legZ],
            restAngleXDeg: -10,
            lowerBendXDeg: 18,
            upperBoneName: `leg_${side}_pivot`,
            lowerBoneName: `shin_${side}_pivot`,
            isLeg: true,
            profile: 'anatomical_leg',
            parent: bodyPivot
        });
        markNamedPart(leg.upperBone);
        markNamedPart(leg.lowerBone);

        // Feathered drumstick cuff hugging the upper thigh
        const drumGeo = makeConformedLimbCuff(leg, {
            segment: 'upper', yStartFrac: 0.05, yEndFrac: 0.88,
            clearance: 0.012 * S, flareTop: 0.018 * S, flareBot: 0.008 * S, radialSeg: 10
        });
        leg.upperAttachFrame.add(makeMesh(`turkey_drumstick_${side}`, drumGeo, matBody));
        drumGeo.dispose();

        // Rear avian tarsus spur
        const spurGeo = makeLatheProfile([[0, 0], [0.009 * S, 0.002 * S], [0.005 * S, 0.020 * S], [0, 0.028 * S]], 7);
        const spurMesh = makeMesh(`turkey_spur_${side}`, spurGeo, matBeakLegs);
        spurMesh.position.set(-sgn * 0.006 * S, -L.tarsusLen * 0.56, -L.rTarsusEnd * 0.75);
        spurMesh.rotation.x = -Math.PI * 0.42;
        spurMesh.rotation.z = sgn * 0.18;
        leg.lowerAttachFrame.add(spurMesh);
        spurGeo.dispose();

        // Sculpted three-toed avian foot planted flat at ankle end
        const footGroup = makeSculptedPawOrHoof(`turkey_foot_${side}`, 'reptile_talon', {
            primary: matBeakLegs, claw: matDark
        }, { scale: 0.74 * S });
        footGroup.position.set(leg.endInAttachFrame[0], leg.endInAttachFrame[1], leg.endInAttachFrame[2]);
        footGroup.rotation.set(-0.14, sgn * 0.08, 0);
        leg.lowerAttachFrame.add(footGroup);
    }

    // ---- 6. Structure-Knob Accessories (Harvest Ribbon Collar or Pilgrim Buckle Hat) ----
    if (accessoryStyle === 'harvest_ribbon') {
        const collarPts = [];
        const segs = 14;
        const collarAnchor = neck.evalNeckAt(0.14, 0);
        for (let i = 0; i < segs; i++) {
            const a = (i / segs) * Math.PI * 2;
            const rC = collarAnchor.radius + 0.016 * S;
            collarPts.push([Math.sin(a) * rC, 0, Math.cos(a) * rC]);
        }
        const collarGeo = makeTaperedTube(collarPts, 0.015 * S, 16, 7, { closed: true, profile: 'strap', aspect: 1.4 });
        const collarMesh = markNamedPart(makeMesh('turkey_harvest_collar', collarGeo, matRibbon));
        collarMesh.position.set(collarAnchor.localPos[0], collarAnchor.localPos[1], collarAnchor.localPos[2]);
        collarAnchor.bone.add(collarMesh);
        collarGeo.dispose();

        // Off-center bow loops + glowing harvest lantern bell + circular farm tag decal
        for (const sgn of [-1, 1]) {
            const bowGeo = makeRoundedBox(0.044 * S, 0.026 * S, 0.016 * S, 0.008 * S, 2);
            const bowMesh = makeMesh(`turkey_bow_${sgn > 0 ? 'l' : 'r'}`, bowGeo, matRibbon);
            bowMesh.position.set(collarAnchor.localPos[0] + 0.016 * S + sgn * 0.026 * S, collarAnchor.localPos[1] - 0.008 * S, collarAnchor.localPos[2] + collarAnchor.radius + 0.024 * S);
            bowMesh.rotation.z = sgn * (0.28 + (rand() - 0.5) * 0.08);
            collarAnchor.bone.add(bowMesh);
            bowGeo.dispose();
        }
        const bellGeo = makeLatheProfile([
            [0, 0], [0.014 * S, 0.004 * S], [0.022 * S, 0.018 * S], [0.016 * S, 0.036 * S], [0.007 * S, 0.044 * S], [0, 0.046 * S]
        ], 10);
        const bellMesh = markNamedPart(makeMesh('turkey_brass_bell', bellGeo, matBrass));
        bellMesh.position.set(collarAnchor.localPos[0] + 0.014 * S, collarAnchor.localPos[1] - 0.056 * S, collarAnchor.localPos[2] + collarAnchor.radius + 0.026 * S);
        collarAnchor.bone.add(bellMesh);
        bellGeo.dispose();

        const gemGeo = new THREE.OctahedronGeometry(0.011 * S, 0);
        const gemMesh = makeMesh('turkey_lantern_bead', gemGeo, matGlow, false);
        gemMesh.position.set(collarAnchor.localPos[0] + 0.014 * S, collarAnchor.localPos[1] - 0.060 * S, collarAnchor.localPos[2] + collarAnchor.radius + 0.026 * S);
        collarAnchor.bone.add(gemMesh);
        gemGeo.dispose();

        const tagGeo = makeLatheProfile([[0, 0], [0.020 * S, 0], [0.020 * S, 0.006 * S], [0, 0.006 * S]], 12);
        const tagMesh = makeMesh('turkey_farm_tag', tagGeo, matBrass);
        tagMesh.rotation.x = Math.PI * 0.5;
        tagMesh.position.set(collarAnchor.localPos[0] - 0.024 * S, collarAnchor.localPos[1] - 0.036 * S, collarAnchor.localPos[2] + collarAnchor.radius + 0.022 * S);
        collarAnchor.bone.add(tagMesh);
        tagGeo.dispose();
        mountSurfaceDecal('turkey_tag_face', tagMesh, decalBadgeMat, [0.034 * S, 0.034 * S], {
            face: '+y', shape: 'circle', surfaceOffset: 0.003 * S, parent: collarAnchor.bone
        });
    } else if (accessoryStyle === 'pilgrim_hat') {
        const hatGroup = makeOffsetGroup(headPivot, 'pilgrim_hat_offset', [-0.12, 0.06, -0.14], [0.006 * S, L.craniumH * 0.44, -0.004 * S]);
        const brimGeo = makeLatheProfile([
            [0, 0], [0.088 * S, 0.004 * S], [0.094 * S, 0.012 * S], [0.084 * S, 0.018 * S], [0, 0.016 * S]
        ], 16, [1.0, 1.0, 1.08]);
        hatGroup.add(markNamedPart(makeMesh('turkey_hat_brim', brimGeo, matDark)));
        brimGeo.dispose();

        const crownGeo = makeLatheProfile([
            [0, 0.012 * S], [0.052 * S, 0.012 * S], [0.058 * S, 0.098 * S], [0.052 * S, 0.106 * S], [0, 0.108 * S]
        ], 16);
        hatGroup.add(markNamedPart(makeMesh('turkey_hat_crown', crownGeo, matDark)));
        crownGeo.dispose();

        const bandGeo = makeLatheProfile([
            [0, 0.016 * S], [0.056 * S, 0.016 * S], [0.057 * S, 0.038 * S], [0, 0.038 * S]
        ], 16);
        hatGroup.add(makeMesh('turkey_hat_band', bandGeo, matRibbon));
        bandGeo.dispose();

        const buckleGeo = makeRoundedBox(0.034 * S, 0.030 * S, 0.010 * S, 0.004 * S, 2);
        const buckleMesh = markNamedPart(makeMesh('turkey_hat_buckle', buckleGeo, matBrass));
        buckleMesh.position.set(0, 0.028 * S, 0.056 * S);
        hatGroup.add(buckleMesh);
        buckleGeo.dispose();

        const pinGeo = new THREE.OctahedronGeometry(0.009 * S, 0);
        const pinMesh = makeMesh('turkey_hat_glow_pin', pinGeo, matGlow, false);
        pinMesh.position.set(0, 0.028 * S, 0.062 * S);
        hatGroup.add(pinMesh);
        pinGeo.dispose();
    }

    // ---- 7. Standard Sockets & Analytical Colliders ----
    addSocket('head_top', headPivot, [0, L.craniumH * 0.54, 0.005 * S], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', face?.jawPivot || headPivot, face?.jawMouthAnchorLocal || [0, -0.01 * S, L.headLen * 0.82], [0, 0, 0], { accepts: ['vfx_breath'] });
    addSocket('back_mount', bodyOffset, [0, sMid.topY + 0.01 * S, -0.02 * S], [0, Math.PI, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(torsoMesh, { name: 'col_turkey_body', type: 'capsule', axis: 'z', parentNode: bodyOffset, layer: 'creature' });
    addAutoCollider(tailOffset, { name: 'col_turkey_tail', type: 'box', parentNode: tailPivot, layer: 'creature' });
    addAutoCollider(wingChains.l.elbowPivot, { name: 'col_turkey_wing_l', type: 'box', parentNode: wingChains.l.elbowPivot, layer: 'creature' });
    addAutoCollider(wingChains.r.elbowPivot, { name: 'col_turkey_wing_r', type: 'box', parentNode: wingChains.r.elbowPivot, layer: 'creature' });

    const totalWingSpan = (L.chestRx * 1.72 + (L.humerusLen + L.radiusLen + L.manusLen) * 2.0);
    const totalLegLen = L.thighLen + L.tarsusLen;

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: ({ alignShiftY }) => ({
            wingSpan: Number(totalWingSpan.toFixed(4)),
            humerusLength: Number(L.humerusLen.toFixed(4)),
            radiusLength: Number(L.radiusLen.toFixed(4)),
            manusLength: Number(L.manusLen.toFixed(4)),
            legLength: Number(totalLegLen.toFixed(4)),
            hipHeight: Number((L.hipY + alignShiftY).toFixed(4))
        })
    });
}