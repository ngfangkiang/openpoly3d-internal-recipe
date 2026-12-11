// Asset: ancient_dragon | Pack: mounts_riding | OpenPoly3D V1.0 Recipe
// Quadruped winged ancient dragon mount with bat_dragon membrane wings, draconic jaw rig, and 4-tier barding.
export const meta = {
    id: 'ancient_dragon',
    name: 'Ancient Dragon',
    pack: 'mounts_riding',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.85, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rideable_mount', 'equippable_sockets', 'winged_flyer'],
    sceneTags: ['dragon', 'ancient', 'mount', 'winged', 'fantasy', 'quadruped', 'boss'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crimson_ember', options: ['crimson_ember', 'obsidian_abyss', 'emerald_elder', 'frost_wyrm'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 2.10, min: 1.80, max: 2.40, step: 0.10 },
        hornOrCrestScale: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.35, step: 0.05 },
        armorTier: { type: 'number', group: 'structure', default: 2, min: 0, max: 3, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Crimson Ember Wyrm',
            values: { colorway: 'crimson_ember', accentColor: '', bodyLength: 2.10, hornOrCrestScale: 1.0, armorTier: 2, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Wild Young Drake',
            values: { colorway: 'emerald_elder', accentColor: '', bodyLength: 1.80, hornOrCrestScale: 0.75, armorTier: 0, nightMode: false, scale: 0.80 }
        },
        grand_max: {
            label: 'Warlord Elder Dragon',
            values: { colorway: 'obsidian_abyss', accentColor: '', bodyLength: 2.40, hornOrCrestScale: 1.30, armorTier: 3, nightMode: false, scale: 1.20 }
        },
        night_or_state: {
            label: 'Molten Night Wyrm',
            values: { colorway: 'obsidian_abyss', accentColor: '#FF6B1A', bodyLength: 2.15, hornOrCrestScale: 1.15, armorTier: 2, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Frostfang Mount',
            values: { colorway: 'frost_wyrm', accentColor: '#00E5FF', bodyLength: 2.00, hornOrCrestScale: 1.20, armorTier: 1, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['dragon_knight_rider', 'dragonbone_greatsword', 'volcanic_dragon_lair', 'ancient_hoard_chest'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset, mountPivotAtLocal,
        createCreatureTorsoSpec, makeCreatureHeadLoft, evalCreatureHeadPoint, buildCreatureFacialFeatures,
        buildCreatureNeck, buildCreatureTail, makeBackMountWingChain, makeSkinnedWingMembrane,
        makeConformedHeadArmor, makeConformedSaddlePad, makeConformedLimbCuff, buildSaddleBedroll,
        makeSkinnedLimb, makeSculptedPawOrHoof, blendSeamNormals,
        makeRoundedBox, makeTaperedTube, makeCurvedPatch, makeSmoothBlob, makeBeveledExtrude,
        makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crimson_ember', 'obsidian_abyss', 'emerald_elder', 'frost_wyrm'], 'crimson_ember');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 1.80, 2.40, 2.10);
    const hornOrCrestScale = clamp(options.hornOrCrestScale, 0.75, 1.35, 1.0);
    const armorTier = clampInt(options.armorTier, 0, 3, 2);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, hornOrCrestScale, armorTier, nightMode, scale: S });

    const PALETTES = {
        crimson_ember: { scales: '#8C2528', darkScale: '#4A1419', belly: '#D6B083', membrane: '#6A2322', horn: '#362D29', leather: '#523420', armor: '#D4A24C', ember: '#FF9E2C' },
        obsidian_abyss: { scales: '#2B2F3B', darkScale: '#181A22', belly: '#5C5B66', membrane: '#3C2738', horn: '#48454E', leather: '#3A2822', armor: '#9AA6B5', ember: '#FF5E1A' },
        emerald_elder: { scales: '#2B6847', darkScale: '#193C2A', belly: '#C7C18E', membrane: '#385C3E', horn: '#42382C', leather: '#5C3B22', armor: '#C99B44', ember: '#52FF9C' },
        frost_wyrm: { scales: '#3C6E91', darkScale: '#213D54', belly: '#D7E5F0', membrane: '#4E7A9E', horn: '#8EA2B5', leather: '#3F4A59', armor: '#BCC8D4', ember: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.crimson_ember;
    const emberHex = resolveHex(accentColor, pal.ember);

    const L = strictLayout({
        S,
        len: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.36 * S,
        chestRy: 0.39 * S,
        hipY: 0.96 * S,
        frontZ: bodyLength * 0.31 * S,
        rearZ: -bodyLength * 0.31 * S,
        wingShoulderZ: bodyLength * 0.21 * S,
        saddleZ: -0.04 * S,
        headLen: 0.56 * S,
        neckH: 0.64 * S,
        neckFwd: 0.44 * S,
        hornScale: hornOrCrestScale * S,
        wingSpanEst: 4.35 * S
    });

    const matScales = makeMat('mat_dragon_scales', 'primary_surface', {
        color: pal.scales, roughness: 0.50, metalness: 0.06, microKind: 'scales', aoMode: 'warm'
    });
    const matDarkScale = makeMat('mat_dragon_dark_scale', 'secondary_trim', {
        color: pal.darkScale, roughness: 0.56, metalness: 0.06, microKind: 'scales'
    });
    const matBelly = makeMat('mat_dragon_belly', 'organic_skin', {
        color: pal.belly, roughness: 0.66, metalness: 0.02, microKind: 'hide_wrinkle', aoMode: 'warm'
    });
    const matMembrane = makeMat('mat_dragon_membrane', 'cloth_accent', {
        color: pal.membrane, roughness: 0.68, metalness: 0.02, microKind: 'leather', side: THREE.DoubleSide
    });
    const matHorn = makeMat('mat_dragon_horn', 'stone_mineral', {
        color: pal.horn, roughness: 0.84, metalness: 0.04, microKind: 'horn_bone'
    });
    const matLeather = makeMat('mat_dragon_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.74, metalness: 0.04, microKind: 'leather'
    });
    const matArmor = makeMat('mat_dragon_armor', 'metal_hardware', {
        color: pal.armor, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGum = makeMat('mat_dragon_gum', 'organic_skin', {
        color: '#4B1F26', roughness: 0.44, metalness: 0.02
    });
    const matEmber = makeMat('mat_dragon_ember', 'emissive_core', {
        color: emberHex, roughness: 0.12, metalness: 0.14,
        emissive: emberHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: emberHex, dayEmissiveIntensity: 0.28,
        nightEmissive: emberHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_dragon_crest_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = emberHex;
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.16);
        ctx.lineTo(w * 0.66, h * 0.5);
        ctx.lineTo(w * 0.5, h * 0.84);
        ctx.lineTo(w * 0.34, h * 0.5);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = '#FFF6E5';
        ctx.lineWidth = w * 0.025;
        ctx.stroke();
    }, {
        size: 256, clipCircle: true, roughness: 0.35, metalness: 0.25,
        dayEmissive: emberHex, dayEmissiveIntensity: 0.15,
        nightEmissive: emberHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crimson_ember;
        const g = rHex(applied.accentColor, p.ember);
        if (matByName.mat_dragon_scales) matByName.mat_dragon_scales.color.set(p.scales);
        if (matByName.mat_dragon_dark_scale) matByName.mat_dragon_dark_scale.color.set(p.darkScale);
        if (matByName.mat_dragon_belly) matByName.mat_dragon_belly.color.set(p.belly);
        if (matByName.mat_dragon_membrane) matByName.mat_dragon_membrane.color.set(p.membrane);
        if (matByName.mat_dragon_horn) matByName.mat_dragon_horn.color.set(p.horn);
        if (matByName.mat_dragon_leather) matByName.mat_dragon_leather.color.set(p.leather);
        if (matByName.mat_dragon_armor) matByName.mat_dragon_armor.color.set(p.armor);
        if (matByName.mat_dragon_ember) {
            matByName.mat_dragon_ember.color.set(g);
            setDayEmissive(matByName.mat_dragon_ember, g, 0.28);
            setNightEmissive(matByName.mat_dragon_ember, g, 1.55);
        }
        if (matByName.mat_dragon_crest_decal) {
            setDayEmissive(matByName.mat_dragon_crest_decal, g, 0.15);
            setNightEmissive(matByName.mat_dragon_crest_decal, g, 0.95);
        }
    });

    // 1. Primary Trunk & Torso
    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-20, 20], y: [-35, 35], z: [-15, 15] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.78, 0.92, 0.06 * S, {
        proportionMode: 'heroic_steed',
        dorsalRidge: 0.08,
        sternalKeel: 0.16,
        bellyFlat: 0.12,
        muscleProfile: { pectoralBulge: 0.18, ribFluting: 0.08, flankTuck: 0.12, haunchFlare: 0.16 }
    });
    const torsoMesh = markNamedPart(makeMesh('dragon_torso', torsoSpec.makeTorsoGeo({ tubularSeg: 18, radialSeg: 16 }), matScales));
    bodyPivot.add(torsoMesh);

    // Ventral armored belly scutes strictly inside [-0.74*halfL, +0.72*halfL]
    for (let i = 0; i < 6; i++) {
        const zScute = (-0.64 + i * 0.26) * L.halfL;
        const sl = torsoSpec.evalAtZ(zScute);
        const scuteGeo = makeCurvedPatch(sl.rx * 1.38, 0.22 * S, 0.018 * S, 1.35 / S, 0.25 / S, { segX: 6, segY: 3, oval: 0.32 });
        const scute = makeMesh(`dragon_belly_scute_${i}`, scuteGeo, matBelly);
        scute.position.set(0, sl.botY + 0.012 * S, zScute);
        scute.rotation.x = Math.PI * 0.5;
        bodyPivot.add(scute);
        scuteGeo.dispose();
    }

    // Dorsal spine plates (strictly respecting SEAT_OBSTRUCTED: clear of |z - L.saddleZ| <= 0.28 * S)
    const torsoSpineZs = [L.halfL * 0.68, L.halfL * 0.48, -L.halfL * 0.36, -L.halfL * 0.56, -L.halfL * 0.76];
    for (const [si, zSp] of torsoSpineZs.entries()) {
        if (Math.abs(zSp - L.saddleZ) <= 0.28 * S) continue;
        const topPt = torsoSpec.evalSurfaceAt(zSp, 0, -0.012 * S);
        const hSp = (0.14 + (si % 2) * 0.03) * L.hornScale;
        const spGeo = makeTaperedTube([[0, 0, 0], [0, hSp * 0.65, -0.04 * S], [0, hSp, -0.10 * S]], [0.026 * S, 0.016 * S, 0.004 * S], 5, 6);
        const sp = makeMesh(`dragon_dorsal_spine_${si}`, spGeo, matHorn);
        sp.position.set(topPt[0], topPt[1], topPt[2]);
        bodyPivot.add(sp);
        spGeo.dispose();
    }

    // 2. Sculpted Muscular Neck & Draconic Head
    const headSpec = {
        headProfile: 'draconic',
        headLen: L.headLen,
        craniumW: 0.28 * S,
        craniumH: 0.25 * S,
        snoutW: 0.17 * S,
        snoutH: 0.14 * S,
        snoutDrop: 0.024 * S,
        browRidge: 0.036 * S,
        cheekboneFlare: 0.032 * S
    };
    const neckRes = buildCreatureNeck(torsoSpec, bodyPivot, matScales, {
        scale: S, name: 'dragon_neck', zNeck: L.halfL * 0.80,
        neckH: L.neckH, neckFwd: L.neckFwd,
        rBase: L.chestRy * 0.56, rMid: L.chestRy * 0.43, rTip: 0.125 * S,
        craniumW: headSpec.craniumW, craniumH: headSpec.craniumH, boneCount: 3
    });
    for (const b of neckRes.bones) {
        registerJoint(b, { role: 'neck_bend', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'], limitsDeg: { x: [-22, 24], y: [-28, 28], z: [-14, 14] } });
    }

    // Neck dorsal crest spines & ventral throat scutes (auto-targeted via evalNeckAt / evalNeckSurfaceAt)
    for (const [ni, u] of [0.22, 0.44, 0.66, 0.84].entries()) {
        const dInfo = neckRes.evalNeckAt(u, -0.010 * S);
        const hNeckSp = (0.11 + (1 - u) * 0.05) * L.hornScale;
        const nSpGeo = makeTaperedTube([[0, 0, 0], [0, hNeckSp * 0.65, -0.035 * S], [0, hNeckSp, -0.085 * S]], [0.022 * S, 0.013 * S, 0.004 * S], 5, 6);
        const nSp = makeMesh(`dragon_neck_spine_${ni}`, nSpGeo, matHorn);
        nSp.position.set(...dInfo.localPos);
        dInfo.bone.add(nSp);
        nSpGeo.dispose();

        const vInfo = neckRes.evalNeckSurfaceAt(u, Math.PI, 0.006 * S);
        const tGeo = makeCurvedPatch(vInfo.radius * 1.45, 0.12 * S, 0.014 * S, 1.8 / S, 0.2 / S, { segX: 6, segY: 3, oval: 0.25 });
        const tScute = makeMesh(`dragon_throat_scute_${ni}`, tGeo, matBelly);
        tScute.position.set(...vInfo.localPos);
        tScute.rotation.x = vInfo.rotX;
        vInfo.bone.add(tScute);
        tGeo.dispose();
    }

    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckRes.tipBone, [0, 0, 0], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-28, 34], y: [-45, 45], z: [-20, 20] }
    }));
    const headOffset = makeBoneOffset(headPivot, 'head_pitch_offset', [0.16, 0, 0], [0, 0, 0], { isPreview: false });
    const headMesh = markNamedPart(makeMesh('dragon_head', makeCreatureHeadLoft(headSpec), matScales));
    headOffset.add(headMesh);

    const faceRes = buildCreatureFacialFeatures(headSpec, headMesh, headPivot, {
        skin: matScales, primary: matScales, trim: matDarkScale, horn: matHorn,
        trimDark: matDarkScale, gum: matGum, teeth: matHorn, tongue: matGum
    }, {
        faceHost: headOffset, archetypeRole: 'draconic', irisColor: emberHex, pupilShape: 'slit',
        hasArticulatedJaw: true, jawOpenRatio: nightMode ? 0.26 : 0.12, fangPairs: 3, attachCorrectives: true
    });

    // Swept Ancient Horns (with hero asymmetric battle-chipped right horn + gilded horn band)
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const isScarred = side === 'r';
        const hornBase = evalCreatureHeadPoint(headSpec, 0.24, sgn * 36, -0.016 * S);
        const hLen = (isScarred ? 0.42 : 0.56) * L.hornScale;
        const mainHornPts = [
            [0, 0, 0],
            [sgn * 0.08 * L.hornScale, 0.12 * L.hornScale, -hLen * 0.38],
            [sgn * 0.13 * L.hornScale, 0.19 * L.hornScale, -hLen * 0.78],
            [sgn * 0.11 * L.hornScale, 0.24 * L.hornScale, -hLen]
        ];
        const mainHornGeo = makeTaperedTube(
            mainHornPts,
            [0.044 * S, 0.032 * S, 0.020 * S, isScarred ? 0.015 * S : 0.005 * S],
            10, 8
        );
        const mainHorn = markNamedPart(makeMesh(`dragon_horn_main_${side}`, mainHornGeo, matHorn));
        mainHorn.position.set(...hornBase);
        headOffset.add(mainHorn);
        mainHornGeo.dispose();

        // Asymmetric gilded war-band around the battle-scarred right horn
        if (isScarred) {
            const bandGeo = makeTaperedTube([mainHornPts[1], mainHornPts[2]], [0.037 * S, 0.026 * S], 4, 8);
            const band = makeMesh('dragon_horn_scar_band_r', bandGeo, matArmor);
            band.position.set(...hornBase);
            headOffset.add(band);
            bandGeo.dispose();
        }

        // Secondary cheek frill horn
        const cheekBase = evalCreatureHeadPoint(headSpec, 0.30, sgn * 84, -0.012 * S);
        const cheekGeo = makeTaperedTube(
            [[0, 0, 0], [sgn * 0.09 * L.hornScale, -0.01 * S, -0.14 * L.hornScale], [sgn * 0.12 * L.hornScale, 0.02 * S, -0.24 * L.hornScale]],
            [0.024 * S, 0.015 * S, 0.004 * S], 7, 6
        );
        const cheekHorn = makeMesh(`dragon_cheek_horn_${side}`, cheekGeo, matHorn);
        cheekHorn.position.set(...cheekBase);
        headOffset.add(cheekHorn);
        cheekGeo.dispose();
    }

    // Forehead ember gem (elevated cleanly above chamfron when armorTier >= 2)
    const browPt = evalCreatureHeadPoint(headSpec, 0.38, 0, (armorTier >= 2 ? 0.034 : 0.006) * S);
    const browGemGeo = makeRoundedBox(0.046 * S, 0.036 * S, 0.052 * S, 0.012 * S, 1, 2.4);
    const browGem = makeMesh('dragon_brow_gem', browGemGeo, matEmber);
    browGem.position.set(...browPt);
    headOffset.add(browGem);
    browGemGeo.dispose();

    if (armorTier >= 2) {
        const chamfronGeo = makeConformedHeadArmor(headSpec, { tStart: 0.24, tEnd: 0.86, clearance: 0.012 * S, thickness: 0.014 * S, spanAngleDeg: 70, crestHeight: 0.008 * S });
        headOffset.add(markNamedPart(makeMesh('dragon_chamfron', chamfronGeo, matArmor)));
    }

    // 3. Quadruped Digitigrade Legs, Haunch Musculature & Reptile Talons
    const deg = Math.PI / 180;
    const legRefs = [];
    for (const [prefix, isFront, zPos] of [['f', true, L.frontZ], ['r', false, L.rearZ]]) {
        const restX = isFront ? 12 : -20;
        const lowerX = isFront ? -16 : 40;
        const ankleX = isFront ? 4 : -20;
        const a1 = restX * deg;
        const a2 = (restX + lowerX) * deg;
        const a3 = (restX + lowerX + ankleX) * deg;
        const cosSum = Math.cos(a1) * 0.42 + Math.cos(a2) * 0.35 + Math.cos(a3) * 0.23;
        const sLeg = torsoSpec.evalAtZ(zPos);
        const originY = sLeg.cy - sLeg.ry * 0.22;
        const totalDrop = (L.hipY + originY - 0.065 * S) / Math.max(0.6, cosSum);

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            // Static shoulder/haunch muscle mass blended smoothly into torso
            const muscleGeo = makeSmoothBlob(isFront ? 0.16 * S : 0.19 * S, {
                wSeg: 10, hSeg: 8, amp: 0.08, scaleX: 0.72, scaleY: 1.08, scaleZ: 1.18, seed: isFront ? 11 : 23
            });
            const muscleMesh = makeMesh(`dragon_haunch_${prefix}${side}`, muscleGeo, matScales);
            muscleMesh.position.set(sgn * (sLeg.rx * 0.76), originY + 0.05 * S, zPos);
            bodyPivot.add(muscleMesh);
            bodyPivot.updateMatrixWorld(true);
            blendSeamNormals(muscleMesh, muscleMesh.matrixWorld, torsoMesh, torsoMesh.matrixWorld, 0.14 * S);

            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, matScales, {
                digitigrade: true,
                upperLen: totalDrop * 0.42,
                lowerLen: totalDrop * 0.35,
                tarsusLen: totalDrop * 0.23,
                rTop: (isFront ? 0.135 : 0.155) * S,
                rJoint: (isFront ? 0.092 : 0.102) * S,
                rEnd: 0.070 * S,
                chubbyFlare: 0.18,
                radialSeg: 10,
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
            legRefs.push({ leg, prefix, side });

            const talon = makeSculptedPawOrHoof(`talon_${prefix}${side}`, 'reptile_talon', {
                primary: matScales, skin: matDarkScale, claw: matHorn, pad: matBelly
            }, { scale: 1.15 * S });
            talon.position.set(...leg.footLocalPos);
            talon.rotation.set(...leg.footWorldFlatRot);
            leg.ankleBone.add(talon);

            if (armorTier >= 3) {
                const greaveGeo = makeConformedLimbCuff(leg, { segment: 'lower', yStartFrac: 0.14, yEndFrac: 0.84, clearance: 0.014 * S, flareTop: 0.012 * S, flareBot: 0.008 * S, radialSeg: 10 });
                const greave = makeMesh(`dragon_greave_${prefix}${side}`, greaveGeo, matArmor);
                leg.lowerAttachFrame.add(greave);
            }
        }
    }

    // 4. Articulated Bat/Dragon Wings (makeBackMountWingChain + makeSkinnedWingMembrane)
    const sWing = torsoSpec.evalAtZ(L.wingShoulderZ);
    const sFlank = torsoSpec.evalAtZ(L.rearZ * 0.52);
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const chain = makeBackMountWingChain(side, bodyPivot, {
            space: 'creature_body',
            wingType: 'bat_dragon',
            scale: S,
            scapulaPos: [sgn * (sWing.rx * 0.70), sWing.cy + sWing.ry * 0.58, L.wingShoulderZ],
            flankAnchorInHub: [sgn * (sFlank.rx * 0.82), sFlank.cy + sFlank.ry * 0.12, L.rearZ * 0.52],
            humerusLength: 0.64 * S,
            radiusLength: 0.78 * S,
            manusLength: 0.86 * S,
            foldAmount: 0.14
        });

        const humGeo = makeTaperedTube([[0, 0, 0], chain.humerusEndLocal], [0.060 * S, 0.044 * S], 6, 8);
        chain.shoulderHost.add(markNamedPart(makeMesh(`wing_humerus_${side}`, humGeo, matScales)));
        humGeo.dispose();

        const radGeo = makeTaperedTube([[0, 0, 0], chain.radiusEndLocal], [0.044 * S, 0.032 * S], 6, 8);
        chain.elbowHost.add(makeMesh(`wing_radius_${side}`, radGeo, matScales));
        radGeo.dispose();

        const manusGeo = makeTaperedTube([[0, 0, 0], chain.manusEndLocal], [0.030 * S, 0.013 * S], 6, 8);
        chain.wristHost.add(makeMesh(`wing_manus_${side}`, manusGeo, matDarkScale));
        manusGeo.dispose();

        // Wing thumb claw at wrist apex
        const thumbClawGeo = makeTaperedTube([[0, 0, 0], [sgn * 0.04 * S, 0.08 * S, 0.09 * S], [sgn * 0.05 * S, 0.11 * S, 0.16 * S]], [0.022 * S, 0.014 * S, 0.004 * S], 6, 6);
        chain.wristHost.add(makeMesh(`wing_thumb_claw_${side}`, thumbClawGeo, matHorn));
        thumbClawGeo.dispose();

        // Armored wing-wrist vambrace at armorTier >= 2
        if (armorTier >= 2) {
            const bracerGeo = makeRoundedBox(0.082 * S, 0.072 * S, 0.11 * S, 0.020 * S, 1, 2.4);
            const bracer = makeMesh(`wing_wrist_guard_${side}`, bracerGeo, matArmor);
            chain.wristHost.add(bracer);
            bracerGeo.dispose();
        }

        // Secondary finger ribs (skipping isLeadingEdge so manus is never duplicated)
        for (const [fi, spar] of chain.fingerSparsInWrist.entries()) {
            if (spar.isLeadingEdge) continue;
            const ribGeo = makeTaperedTube([spar.start, spar.end], [0.022 * S, 0.008 * S], 6, 6);
            chain.wristHost.add(makeMesh(`wing_finger_${side}_${fi}`, ribGeo, matDarkScale));
            ribGeo.dispose();
        }

        const memRes = makeSkinnedWingMembrane(`wing_membrane_${side}`, chain.fingerCurves, chain.boneChain, matMembrane, {
            parent: bodyPivot,
            scallopDepth: 0.22,
            camber: 0.036,
            billow: 0.024,
            curvesInRootBoneSpace: true,
            segU: 14,
            segV: 8,
            receiveShadow: false
        });
        if (memRes && memRes.mesh) markNamedPart(memRes.mesh);
    }

    // 5. Skinned Tail & Spade Finial
    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matScales, {
        scale: S, style: 'terrestrial', name: 'dragon_tail',
        points: [
            [0, 0, 0],
            [0, -0.06 * S, -0.46 * S],
            [0, 0.04 * S, -0.96 * S],
            [0, 0.16 * S, -1.46 * S]
        ],
        radii: [0.16 * S, 0.115 * S, 0.072 * S, 0.032 * S],
        boneCount: 3, bonePrefix: 'tail', tubularSeg: 16, radialSeg: 10
    });
    for (const [bi, b] of tailRes.bones.entries()) {
        registerJoint(b, { role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-24, 28], y: [-38, 38] } });
        if (bi < tailRes.bones.length - 1) {
            const tSpGeo = makeTaperedTube([[0, 0, 0], [0, 0.085 * L.hornScale, -0.07 * S]], [0.018 * S, 0.004 * S], 4, 5);
            const tSp = makeMesh(`dragon_tail_spine_${bi}`, tSpGeo, matHorn);
            tSp.position.set(0, (0.095 - bi * 0.025) * S, -0.18 * S);
            b.add(tSp);
            tSpGeo.dispose();
        }
    }

    const spadePts = [
        [0, 0.02 * S], [0.13 * S, -0.12 * S], [0.06 * S, -0.15 * S],
        [0, -0.34 * S], [-0.06 * S, -0.15 * S], [-0.13 * S, -0.12 * S]
    ];
    const spadeGeo = makeBeveledExtrude(spadePts, 0.022 * S, 0.008 * S, { axis: 'y', bevelSegments: 2 });
    const tailSpade = markNamedPart(makeMesh('dragon_tail_spade', spadeGeo, armorTier >= 3 ? matArmor : matDarkScale));
    tailRes.tipBone.add(tailSpade);
    spadeGeo.dispose();

    // 6. Rider Saddle, Asymmetric Bedroll, Barding & Heraldic Crest
    const sMid = torsoSpec.evalAtZ(L.saddleZ);
    if (armorTier >= 1) {
        const saddlePadGeo = makeConformedSaddlePad(torsoSpec, L.saddleZ - 0.22 * S, L.saddleZ + 0.22 * S, { thickness: 0.026 * S, clearance: 0.008 * S, spanAngleDeg: 112 });
        bodyPivot.add(markNamedPart(makeMesh('dragon_saddle_pad', saddlePadGeo, matLeather)));

        const pommelPt = torsoSpec.evalSurfaceAt(L.saddleZ + 0.19 * S, 0, 0.042 * S);
        const pommelGeo = makeRoundedBox(0.24 * S, 0.11 * S, 0.065 * S, 0.022 * S, 1, 2.4);
        const pommel = makeMesh('dragon_saddle_pommel', pommelGeo, matArmor);
        pommel.position.set(...pommelPt);
        bodyPivot.add(pommel);
        pommelGeo.dispose();

        const cantlePt = torsoSpec.evalSurfaceAt(L.saddleZ - 0.19 * S, 0, 0.052 * S);
        const cantleGeo = makeRoundedBox(0.26 * S, 0.13 * S, 0.065 * S, 0.022 * S, 1, 2.4);
        const cantle = makeMesh('dragon_saddle_cantle', cantleGeo, matArmor);
        cantle.position.set(...cantlePt);
        bodyPivot.add(cantle);
        cantleGeo.dispose();

        // Hero asymmetric expedition bedroll on right flank
        buildSaddleBedroll('dragon_bedroll_r', torsoSpec, { cloth: matDarkScale, strap: matLeather, buckle: matArmor }, {
            scale: S, zCenter: L.saddleZ - 0.25 * S, placement: 'flank_longitudinal', side: 'r', parent: bodyPivot
        });

        // Asymmetric rune-clasped saddlebag on left flank
        const bagFrame = torsoSpec.evalSurfaceFrameAt(L.saddleZ - 0.10 * S, 1.15, 0.036 * S);
        const bagGeo = makeRoundedBox(0.095 * S, 0.17 * S, 0.22 * S, 0.024 * S, 1, 2.3);
        const bagMesh = makeMesh('dragon_saddlebag_l', bagGeo, matLeather);
        bagMesh.position.set(...bagFrame.pos);
        bagMesh.rotation.set(...bagFrame.rotLongitudinal);
        bodyPivot.add(bagMesh);
        bagGeo.dispose();
    }

    if (armorTier >= 2) {
        // Sculpted chest gorget with recessed hearth ember & heraldic crest decal
        const chestPt = torsoSpec.evalSurfaceAt(L.halfL * 0.72, Math.PI * 0.78, 0.016 * S);
        const gorgetGeo = makeRoundedBox(0.32 * S, 0.24 * S, 0.075 * S, 0.024 * S, 1, 2.4);
        const gorget = markNamedPart(makeMesh('dragon_chest_gorget', gorgetGeo, matArmor));
        gorget.position.set(0, chestPt[1] + 0.04 * S, L.halfL * 0.86);
        gorget.rotation.x = 0.28;
        bodyPivot.add(gorget);
        gorgetGeo.dispose();

        mountSurfaceDecal('dragon_chest_crest', gorget, matCrestDecal, [0.16 * S, 0.16 * S], {
            face: '+z', shape: 'circle', surfaceOffset: 0.005, conformToSurface: 'auto'
        });
    }

    if (armorTier >= 3) {
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const flankFrame = torsoSpec.evalSurfaceFrameAt(L.saddleZ + 0.04 * S, sgn * 1.25, 0.014 * S);
            const plateGeo = makeRoundedBox(0.036 * S, 0.24 * S, 0.44 * S, 0.012 * S, 1, 2.4);
            const plate = makeMesh(`dragon_flank_barding_${side}`, plateGeo, matArmor);
            plate.position.set(...flankFrame.pos);
            plate.rotation.set(...flankFrame.rotLongitudinal);
            bodyPivot.add(plate);
            plateGeo.dispose();
        }
    }

    // 7. Standard Mount & Creature Sockets + Analytical Colliders
    const seatPt = torsoSpec.evalSurfaceAt(L.saddleZ, 0, (armorTier >= 1 ? 0.046 : 0.018) * S);
    addSocket('rider_seat', bodyPivot, seatPt, [0, 0, 0], { accepts: ['character_rider'] });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const stPivot = mountPivotAtLocal(`stirrup_${side}_pivot`, bodyPivot, [sgn * (sMid.rx + 0.022 * S), sMid.cy + 0.04 * S, L.saddleZ + 0.06 * S], {
            role: 'stirrup_swing', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-25, 35], z: [-15, 25] }
        });
        if (armorTier >= 1) {
            const strapGeo = makeRoundedBox(0.024 * S, 0.34 * S, 0.045 * S, 0.008 * S, 1, 2.5);
            const strap = makeMesh(`stirrup_strap_${side}`, strapGeo, matLeather);
            strap.position.set(0, -0.17 * S, 0);
            stPivot.add(strap);
            strapGeo.dispose();

            const ironGeo = makeRoundedBox(0.034 * S, 0.085 * S, 0.095 * S, 0.012 * S, 1, 2.5);
            const iron = makeMesh(`stirrup_iron_${side}`, ironGeo, matArmor);
            iron.position.set(0, -0.35 * S, 0);
            stPivot.add(iron);
            ironGeo.dispose();
        }
        addSocket(`stirrup_${side}`, stPivot, [0, -0.35 * S, 0], [0, 0, 0], { accepts: ['character_foot_ik'] });
        addSocket(`bridle_${side}`, headOffset, [sgn * 0.085 * S, -0.03 * S, L.headLen * 0.68], [0, 0, 0], { accepts: ['reins_anchor'] });
    }

    addSocket('head_top', headOffset, [0, 0.15 * S, 0.06 * S], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket(
        'mouth_fx',
        (faceRes && faceRes.jawPivot) || headOffset,
        (faceRes && faceRes.jawMouthAnchorLocal) || [0, -0.05 * S, L.headLen * 0.84],
        [0, 0, 0],
        { accepts: ['vfx_breath'] }
    );

    addAutoCollider(torsoMesh, { name: 'col_dragon_body', type: 'capsule', parentNode: bodyPivot, layer: 'creature', axis: 'z' });
    addAutoCollider(headMesh, { name: 'col_dragon_head', type: 'sphere', parentNode: headPivot, layer: 'creature' });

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
            frontLegLength: Number((L.hipY - 0.065 * S).toFixed(4)),
            rearLegLength: Number((L.hipY - 0.065 * S).toFixed(4)),
            hipHeight: Number(L.hipY.toFixed(4)),
            axleSpan: Number((L.frontZ - L.rearZ).toFixed(4)),
            saddleStraddleWidth: Number((sMid.rx * 2).toFixed(4)),
            riderPelvisPitchDeg: 0,
            stirrupDropY: Number((0.35 * S).toFixed(4)),
            wingSpan: Number(L.wingSpanEst.toFixed(4))
        }
    });
}