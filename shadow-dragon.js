// Asset: shadow_dragon | Pack: mounts_riding | OpenPoly3D V1.0 Recipe
// Winged quadruped shadow dragon mount with bat_dragon skinned wings, draconic jaw,
// conformed barding, asymmetric tack, and localized void-crystal night glow.

export const meta = {
    id: 'shadow_dragon',
    name: 'Shadow Dragon',
    pack: 'mounts_riding',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'floor',
        clearanceRadius: 1.85,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['rideable_mount', 'equippable_sockets', 'winged_flyer'],
    sceneTags: ['dragon', 'shadow', 'mount', 'winged', 'fantasy', 'quadruped', 'boss'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'abyssal_obsidian',
            options: ['abyssal_obsidian', 'void_amethyst', 'eclipse_ash']
        },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 1.78, min: 1.56, max: 2.04, step: 0.04 },
        hornOrCrestScale: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.35, step: 0.05 },
        armorTier: { type: 'number', group: 'structure', default: 2, min: 0, max: 3, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.18, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Abyssal Shadow Dragon',
            values: { colorway: 'abyssal_obsidian', accentColor: '', bodyLength: 1.78, hornOrCrestScale: 1.0, armorTier: 2, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Feral Shadow Drake',
            values: { colorway: 'abyssal_obsidian', accentColor: '', bodyLength: 1.56, hornOrCrestScale: 0.75, armorTier: 0, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Dread Sovereign Wyrm',
            values: { colorway: 'void_amethyst', accentColor: '', bodyLength: 2.02, hornOrCrestScale: 1.30, armorTier: 3, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Voidfire Nightwing',
            values: { colorway: 'abyssal_obsidian', accentColor: '#A855F7', bodyLength: 1.82, hornOrCrestScale: 1.15, armorTier: 2, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Eclipse Scout Wyrm',
            values: { colorway: 'eclipse_ash', accentColor: '#FF3B6B', bodyLength: 1.68, hornOrCrestScale: 1.25, armorTier: 1, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['shadow_knight_rider', 'void_dragon_lance', 'obsidian_dragon_roost', 'runic_saddle_chest'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeStrutBetween, makeBonePivot, makeBoneOffset, mountPivotAtLocal,
        createCreatureTorsoSpec, makeCreatureHeadLoft, evalCreatureHeadPoint, buildCreatureFacialFeatures,
        buildCreatureNeck, buildCreatureTail,
        makeConformedHeadArmor, makeConformedSaddlePad, makeConformedLimbCuff, buildSaddleBedroll,
        makeSkinnedLimb, makeSculptedPawOrHoof, makeBackMountWingChain, makeSkinnedWingMembrane,
        makeRoundedBox, makeBeveledExtrude, makeCurvedPatch, makeTaperedTube, makeSmoothBlob,
        makeFaceted, bakeConvexEdgeHighlight, blendSeamNormals,
        makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['abyssal_obsidian', 'void_amethyst', 'eclipse_ash'], 'abyssal_obsidian');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 1.56, 2.04, 1.78);
    const hornOrCrestScale = clamp(options.hornOrCrestScale, 0.75, 1.35, 1.0);
    const armorTier = clampInt(options.armorTier, 0, 3, 2);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.18, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, hornOrCrestScale, armorTier, nightMode, scale: S });

    const PALETTES = {
        abyssal_obsidian: {
            scales: '#232531',
            belly: '#4A4D5E',
            membrane: '#382546',
            horn: '#1B1922',
            leather: '#3A2824',
            cloth: '#4F245E',
            armor: '#7C8698',
            emissive: '#A855F7'
        },
        void_amethyst: {
            scales: '#2B223D',
            belly: '#56496E',
            membrane: '#232F4D',
            horn: '#241E30',
            leather: '#352630',
            cloth: '#2D4B73',
            armor: '#A89468',
            emissive: '#00E5FF'
        },
        eclipse_ash: {
            scales: '#33363D',
            belly: '#6B6763',
            membrane: '#4A242D',
            horn: '#222024',
            leather: '#4A2E25',
            cloth: '#7A2334',
            armor: '#8E8880',
            emissive: '#FF3B6B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.abyssal_obsidian;
    const glowHex = resolveHex(accentColor, pal.emissive);

    const L = strictLayout({
        S,
        len: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.34 * S,
        chestRy: 0.36 * S,
        hipY: 0.96 * S,
        frontZ: bodyLength * 0.31 * S,
        rearZ: -bodyLength * 0.31 * S,
        saddleZ: -0.02 * S,
        wingShoulderZ: bodyLength * 0.24 * S,
        headLen: 0.52 * S,
        neckH: 0.64 * S,
        neckFwd: 0.42 * S,
        hornScale: hornOrCrestScale,
        wingHumerus: 0.54 * S,
        wingRadius: 0.72 * S,
        wingManus: 0.88 * S,
        wingFold: armorTier === 0 ? 0.12 : 0.18
    });

    const matScales = makeMat('mat_dragon_scales', 'primary_surface', {
        color: pal.scales, roughness: 0.44, metalness: 0.08, microKind: 'scales', aoMode: 'cool'
    });
    const matBelly = makeMat('mat_dragon_belly', 'organic_skin', {
        color: pal.belly, roughness: 0.54, metalness: 0.04, microKind: 'hide_wrinkle', aoMode: 'warm'
    });
    const matMembrane = makeMat('mat_dragon_membrane', 'cloth_accent', {
        color: pal.membrane, roughness: 0.58, metalness: 0.04, side: THREE.DoubleSide, microKind: 'leather'
    });
    const matHorn = makeMat('mat_dragon_horn', 'secondary_trim', {
        color: pal.horn, roughness: 0.34, metalness: 0.14, microKind: 'horn_bone'
    });
    const matLeather = makeMat('mat_dragon_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather'
    });
    const matCloth = makeMat('mat_dragon_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matArmor = makeMat('mat_dragon_armor', 'metal_hardware', {
        color: pal.armor, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matDark = makeMat('mat_dragon_dark', 'secondary_trim', {
        color: '#15141C', roughness: 0.76, metalness: 0.04
    });
    const matGum = makeMat('mat_dragon_gum', 'organic_skin', {
        color: '#3B1E2A', roughness: 0.48, metalness: 0.02
    });
    const matFang = makeMat('mat_dragon_fang', 'secondary_trim', {
        color: '#EAE3D2', roughness: 0.24, metalness: 0.06
    });
    const matTongue = makeMat('mat_dragon_tongue', 'organic_skin', {
        color: '#6E2B42', roughness: 0.42, metalness: 0.02
    });
    const matEmissive = makeMat('mat_dragon_emissive', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const crestDecalMat = makeCanvasDecal('mat_dragon_crest_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5, rOuter = w * 0.44;
        ctx.fillStyle = '#181622';
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter * 0.86, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = glowHex;
        ctx.beginPath();
        ctx.moveTo(cx, cy - rOuter * 0.62);
        ctx.lineTo(cx + rOuter * 0.34, cy);
        ctx.lineTo(cx, cy + rOuter * 0.62);
        ctx.lineTo(cx - rOuter * 0.34, cy);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#181622';
        ctx.beginPath();
        ctx.ellipse(cx, cy, rOuter * 0.11, rOuter * 0.34, 0, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 256, clipCircle: true, roughness: 0.28, metalness: 0.25,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.2 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.2, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.abyssal_obsidian;
        const g = rHex(applied.accentColor, p.emissive);
        if (matByName.mat_dragon_scales) matByName.mat_dragon_scales.color.set(p.scales);
        if (matByName.mat_dragon_belly) matByName.mat_dragon_belly.color.set(p.belly);
        if (matByName.mat_dragon_membrane) matByName.mat_dragon_membrane.color.set(p.membrane);
        if (matByName.mat_dragon_horn) matByName.mat_dragon_horn.color.set(p.horn);
        if (matByName.mat_dragon_leather) matByName.mat_dragon_leather.color.set(p.leather);
        if (matByName.mat_dragon_cloth) matByName.mat_dragon_cloth.color.set(p.cloth);
        if (matByName.mat_dragon_armor) matByName.mat_dragon_armor.color.set(p.armor);
        if (matByName.mat_dragon_emissive) {
            matByName.mat_dragon_emissive.color.set(g);
            setDayEmissive(matByName.mat_dragon_emissive, g, 0.35);
            setNightEmissive(matByName.mat_dragon_emissive, g, 1.65);
        }
        if (matByName.mat_dragon_crest_decal) {
            setDayEmissive(matByName.mat_dragon_crest_decal, g, 0.25);
            setNightEmissive(matByName.mat_dragon_crest_decal, g, 1.2);
        }
    });

    // ---- 1. Root Body Pivot & 3-Zone Anatomical Torso ----
    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-22, 22], y: [-35, 35], z: [-18, 18] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.78, 0.92, 0.06 * S, {
        proportionMode: 'heroic_steed',
        dorsalRidge: 0.08,
        sternalKeel: 0.16,
        bellyFlat: 0.10,
        muscleProfile: { pectoralBulge: 0.14, ribFluting: 0.06, flankTuck: 0.10, haunchFlare: 0.14 }
    });
    const torsoMesh = markNamedPart(makeMesh('dragon_torso', torsoSpec.makeTorsoGeo({ tubularSeg: 22, radialSeg: 18 }), matScales));
    bodyPivot.add(torsoMesh);

    const sFront = torsoSpec.evalAtZ(L.frontZ);
    const sMid = torsoSpec.evalAtZ(L.saddleZ);
    const sRear = torsoSpec.evalAtZ(L.rearZ);
    const sWing = torsoSpec.evalAtZ(L.wingShoulderZ);

    // Static muscular scapula & haunch masses blended into torso
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const scapGeo = makeSmoothBlob(0.15 * S, { wSeg: 10, hSeg: 8, scaleX: 0.78, scaleY: 1.12, scaleZ: 1.25, amp: 0.04 });
        const scapMesh = makeMesh(`dragon_scapula_${side}`, scapGeo, matScales);
        scapMesh.position.set(sgn * (sFront.rx * 0.68), sFront.cy + sFront.ry * 0.16, L.frontZ - 0.02 * S);
        bodyPivot.add(scapMesh);
        blendSeamNormals(scapMesh, null, torsoMesh, null, 0.06 * S);

        const haunchGeo = makeSmoothBlob(0.16 * S, { wSeg: 10, hSeg: 8, scaleX: 0.76, scaleY: 1.15, scaleZ: 1.28, amp: 0.04 });
        const haunchMesh = makeMesh(`dragon_haunch_${side}`, haunchGeo, matScales);
        haunchMesh.position.set(sgn * (sRear.rx * 0.66), sRear.cy + sRear.ry * 0.08, L.rearZ + 0.02 * S);
        bodyPivot.add(haunchMesh);
        blendSeamNormals(haunchMesh, null, torsoMesh, null, 0.06 * S);
    }

    // Ventral belly scutes strictly inside [-0.74 * halfL, +0.76 * halfL]
    const scuteCount = 7;
    for (let i = 0; i < scuteCount; i++) {
        const u = i / (scuteCount - 1);
        const zScute = -L.halfL * 0.70 + u * (L.halfL * 1.44);
        const sl = torsoSpec.evalAtZ(zScute);
        const scuteW = sl.rx * 1.18;
        const scuteL = (L.len * 0.74) / scuteCount * 1.08;
        const scuteGeo = makeCurvedPatch(scuteW, scuteL, 0.018 * S, 1.35 / Math.max(0.2, sl.rx), 0.18, { segX: 6, segY: 3, oval: 0.35 });
        const scuteMesh = makeMesh(`dragon_belly_scute_${i}`, scuteGeo, matBelly);
        scuteMesh.position.set(0, sl.botY + 0.010 * S, zScute);
        scuteMesh.rotation.set(Math.PI * 0.5, 0, 0);
        bodyPivot.add(scuteMesh);
    }

    // Dorsal obsidian spine fins (strictly clear of |z - saddleZ| <= 0.16 * S)
    const spineProfile = [
        [0, 0], [0.055 * S, 0.015 * S], [0.028 * S, 0.12 * S * L.hornScale],
        [-0.035 * S, 0.15 * S * L.hornScale], [-0.065 * S, 0.03 * S], [-0.045 * S, 0]
    ];
    const dorsalZs = [
        L.halfL * 0.72, L.halfL * 0.54, L.halfL * 0.34,
        L.saddleZ - 0.24 * S, -L.halfL * 0.46, -L.halfL * 0.66
    ];
    dorsalZs.forEach((zSp, idx) => {
        if (Math.abs(zSp - L.saddleZ) <= 0.16 * S) return;
        const sl = torsoSpec.evalAtZ(zSp);
        const hScale = idx < 3 ? (1.0 - idx * 0.12) : (0.92 - (idx - 3) * 0.10);
        const pts = spineProfile.map(([px, py]) => [px * hScale, py * hScale]);
        const finGeo = makeBeveledExtrude(pts, 0.024 * S, 0.005 * S, { axis: 'x', bevelSegments: 1 });
        const finMesh = makeMesh(`dragon_dorsal_spine_${idx}`, finGeo, matHorn);
        finMesh.position.set(0, sl.topY - 0.018 * S, zSp);
        bodyPivot.add(finMesh);
    });

    // ---- 2. Skinned Neck, Throat Scutes, Dorsal Spines & Draconic Head ----
    const headSpec = {
        headProfile: 'draconic',
        headLen: L.headLen,
        craniumW: 0.24 * S,
        craniumH: 0.22 * S,
        snoutW: 0.14 * S,
        snoutH: 0.13 * S,
        snoutDrop: 0.022 * S,
        browRidge: 0.15,
        orbitIndent: 0.16,
        cheekboneFlare: 0.12
    };

    const neckRes = buildCreatureNeck(torsoSpec, bodyPivot, matScales, {
        scale: S,
        name: 'dragon_neck',
        zNeck: L.halfL * 0.82,
        neckH: L.neckH,
        neckFwd: L.neckFwd,
        rBase: 0.18 * S,
        rMid: 0.145 * S,
        rTip: 0.115 * S,
        craniumW: headSpec.craniumW,
        craniumH: headSpec.craniumH,
        boneCount: 3
    });

    // Dorsal neck crest spines via evalNeckAt (never positive +Y on tipBone)
    const neckSpineUs = [0.18, 0.38, 0.58, 0.78];
    neckSpineUs.forEach((u, idx) => {
        const info = neckRes.evalNeckAt(u, 0.006 * S);
        const kSz = (0.85 - idx * 0.08) * L.hornScale;
        const pts = spineProfile.map(([px, py]) => [px * kSz, py * kSz]);
        const spGeo = makeBeveledExtrude(pts, 0.020 * S, 0.004 * S, { axis: 'x', bevelSegments: 1 });
        const spMesh = makeMesh(`dragon_neck_spine_${idx}`, spGeo, matHorn);
        spMesh.position.set(...info.localPos);
        spMesh.rotation.set(-0.35, 0, 0);
        info.bone.add(spMesh);
    });

    // Ventral throat scutes via evalNeckSurfaceAt(u, Math.PI, surfaceOffset)
    const throatUs = [0.20, 0.40, 0.60, 0.78];
    throatUs.forEach((u, idx) => {
        const info = neckRes.evalNeckSurfaceAt(u, Math.PI, 0.005 * S);
        const plateW = info.radius * 1.45;
        const plateH = 0.095 * S;
        const tGeo = makeCurvedPatch(plateW, plateH, 0.014 * S, 2.2 / Math.max(0.1, info.radius), 0.12, { segX: 6, segY: 3, oval: 0.25 });
        const tMesh = makeMesh(`dragon_throat_scute_${idx}`, tGeo, matBelly);
        tMesh.position.set(...info.localPos);
        tMesh.rotation.set(info.rotX, 0, 0);
        info.bone.add(tMesh);
    });

    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckRes.tipBone, [0, 0, 0], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-32, 36], y: [-48, 48], z: [-22, 22] }
    }));
    const headOffset = makeBoneOffset(headPivot, 'head_pitch_offset', [0.16, 0, 0], [0, 0, 0], { isPreview: false });
    const headMesh = markNamedPart(makeMesh('dragon_head', makeCreatureHeadLoft(headSpec), matScales));
    headOffset.add(headMesh);

    const faceRes = buildCreatureFacialFeatures(headSpec, headMesh, headPivot, {
        skin: matScales,
        primary: matScales,
        trim: matHorn,
        horn: matHorn,
        nostril: matDark,
        gum: matGum,
        teeth: matFang,
        tongue: matTongue
    }, {
        faceHost: headOffset,
        archetypeRole: 'draconic',
        irisColor: glowHex,
        pupilShape: 'slit',
        hasArticulatedJaw: true,
        jawOpenRatio: 0.12,
        fangPairs: 3,
        attachCorrectives: true
    });

    // Swept draconic horns (Hero Asymmetry #1: right horn carries a battle-scarred rune collar)
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const hRoot = evalCreatureHeadPoint(headSpec, 0.20, sgn * 36, -0.012 * S);
        const hLen = (side === 'l' ? 1.0 : 0.86) * L.hornScale;
        const hornPts = [
            hRoot,
            [hRoot[0] + sgn * 0.08 * S * hLen, hRoot[1] + 0.10 * S * hLen, hRoot[2] - 0.16 * S * hLen],
            [hRoot[0] + sgn * 0.14 * S * hLen, hRoot[1] + 0.17 * S * hLen, hRoot[2] - 0.34 * S * hLen],
            [hRoot[0] + sgn * 0.12 * S * hLen, hRoot[1] + 0.24 * S * hLen, hRoot[2] - 0.48 * S * hLen]
        ];
        const hornGeo = makeTaperedTube(hornPts, [0.042 * S, 0.032 * S, 0.020 * S, 0.005 * S], 12, 8);
        headOffset.add(markNamedPart(makeMesh(`dragon_horn_${side}`, hornGeo, matHorn)));

        // Lower cheek frill spike
        const cheekRoot = evalCreatureHeadPoint(headSpec, 0.26, sgn * 96, -0.008 * S);
        const cheekPts = [
            cheekRoot,
            [cheekRoot[0] + sgn * 0.07 * S * L.hornScale, cheekRoot[1] - 0.01 * S, cheekRoot[2] - 0.12 * S * L.hornScale],
            [cheekRoot[0] + sgn * 0.10 * S * L.hornScale, cheekRoot[1] - 0.02 * S, cheekRoot[2] - 0.22 * S * L.hornScale]
        ];
        const cheekGeo = makeTaperedTube(cheekPts, [0.024 * S, 0.015 * S, 0.004 * S], 8, 6);
        headOffset.add(makeMesh(`dragon_cheek_spike_${side}`, cheekGeo, matHorn));

        if (side === 'r') {
            const bandGeo = makeRoundedBox(0.056 * S, 0.056 * S, 0.036 * S, 0.012 * S, 1, 2.4);
            const bandMesh = makeMesh('dragon_horn_scar_band_r', bandGeo, matArmor);
            bandMesh.position.set(hRoot[0] + sgn * 0.095 * S * hLen, hRoot[1] + 0.115 * S * hLen, hRoot[2] - 0.19 * S * hLen);
            bandMesh.rotation.set(-0.42, sgn * 0.32, 0);
            headOffset.add(bandMesh);
            bandGeo.dispose();
        }
    }

    // Forehead void crystal (positioned proud of chamfron clearance + crestHeight)
    const browPt = evalCreatureHeadPoint(headSpec, 0.34, 0, armorTier >= 2 ? 0.056 * S : 0.016 * S);
    const browGemGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.028 * S, { wSeg: 6, hSeg: 5, scaleX: 0.72, scaleY: 0.65, scaleZ: 1.45 })), 0.18);
    const browGem = makeMesh('dragon_brow_crystal', browGemGeo, matEmissive);
    browGem.position.set(...browPt);
    browGem.rotation.set(0.24, 0, 0);
    headOffset.add(browGem);

    if (armorTier >= 2) {
        const chamfronGeo = makeConformedHeadArmor(headSpec, {
            tStart: 0.14, tEnd: 0.76, clearance: 0.012 * S, thickness: 0.016 * S, spanAngleDeg: 74, crestHeight: 0.022 * S
        });
        headOffset.add(markNamedPart(makeMesh('dragon_chamfron', chamfronGeo, matArmor)));
    }

    // ---- 3. Bat-Dragon Skinned Wings (makeBackMountWingChain + makeSkinnedWingMembrane) ----
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const chain = makeBackMountWingChain(side, bodyPivot, {
            space: 'creature_body',
            wingType: 'bat_dragon',
            scale: S,
            scapulaPos: [sgn * (sWing.rx * 0.72), sWing.topY - 0.06 * S, L.wingShoulderZ],
            humerusLength: L.wingHumerus,
            radiusLength: L.wingRadius,
            manusLength: L.wingManus,
            foldAmount: L.wingFold
        });

        registerJoint(chain.shoulderPivot, {
            role: 'wing_flap', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
            limitsDeg: { x: [-25, 35], y: sgn > 0 ? [-45, 25] : [-25, 45], z: sgn > 0 ? [-45, 55] : [-55, 45] }
        });
        registerJoint(chain.elbowPivot, {
            role: 'wing_fold', kind: 'skinned_bone', order: 'XYZ', axes: ['y', 'z'],
            limitsDeg: { y: sgn > 0 ? [-65, 25] : [-25, 65], z: [-35, 35] }
        });
        registerJoint(chain.wristPivot, {
            role: 'wing_tip', kind: 'skinned_bone', order: 'XYZ', axes: ['y', 'z'],
            limitsDeg: { y: sgn > 0 ? [-55, 20] : [-20, 55], z: [-25, 25] }
        });

        // Leading-edge muscular wing arm spars along exact chain endpoints
        makeStrutBetween(`wing_humerus_${side}`, [0, 0, 0], chain.humerusEndLocal, [0.056 * S, 0.044 * S], matScales, {
            embedA: 0.03 * S, embedB: 0.02 * S, radialSeg: 8, parent: chain.shoulderHost
        });
        makeStrutBetween(`wing_radius_${side}`, [0, 0, 0], chain.radiusEndLocal, [0.042 * S, 0.032 * S], matScales, {
            embedA: 0.02 * S, embedB: 0.02 * S, radialSeg: 8, parent: chain.elbowHost
        });
        makeStrutBetween(`wing_manus_${side}`, [0, 0, 0], chain.manusEndLocal, [0.030 * S, 0.012 * S], matHorn, {
            embedA: 0.02 * S, embedB: 0.01 * S, radialSeg: 7, parent: chain.wristHost
        });

        // Curved obsidian wing-thumb claw at wrist
        const thumbPts = [
            [0, 0, 0],
            [sgn * 0.02 * S, 0.06 * S * L.hornScale, 0.08 * S * L.hornScale],
            [sgn * 0.01 * S, 0.11 * S * L.hornScale, 0.14 * S * L.hornScale]
        ];
        const thumbClaw = makeMesh(`wing_claw_${side}`, makeTaperedTube(thumbPts, [0.024 * S, 0.016 * S, 0.004 * S], 8, 6), matHorn);
        chain.wristHost.add(thumbClaw);

        // Glowing wing-wrist void rune gem
        const wristGemGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.024 * S, { wSeg: 6, hSeg: 5, scaleX: 0.8, scaleY: 0.8, scaleZ: 1.2 })), 0.18);
        const wristGem = makeMesh(`wing_rune_gem_${side}`, wristGemGeo, matEmissive);
        wristGem.position.set(0, 0.028 * S, 0.012 * S);
        chain.wristHost.add(wristGem);

        // Finger spars (strictly skip isLeadingEdge to avoid duplicating wing_manus)
        chain.fingerSparsInWrist.forEach((spar, idx) => {
            if (spar.isLeadingEdge) return;
            makeStrutBetween(`wing_finger_${side}_${idx}`, spar.start, spar.end, [0.018 * S, 0.007 * S], matHorn, {
                embedA: 0.015 * S, embedB: 0.005 * S, radialSeg: 6, parent: chain.wristHost
            });
        });

        // Wing-root armored pauldron at tier 3
        if (armorTier >= 3) {
            const wpGeo = makeCurvedPatch(0.24 * S, 0.20 * S, 0.022 * S, 1.8, 1.2, { segX: 6, segY: 4, oval: 0.4 });
            const wpMesh = makeMesh(`wing_pauldron_${side}`, wpGeo, matArmor);
            wpMesh.position.set(sgn * 0.08 * S, 0.055 * S, -0.02 * S);
            wpMesh.rotation.set(-0.22, sgn * 0.35, sgn * -0.25);
            chain.shoulderHost.add(wpMesh);
        }

        // Bat-dragon scalloped membrane (dimensionless scallopDepth, receiveShadow: false)
        makeSkinnedWingMembrane(`wing_membrane_${side}`, chain.fingerCurves, chain.boneChain, matMembrane, {
            scallopDepth: 0.22,
            camber: 0.038,
            billow: 0.024,
            curvesInRootBoneSpace: true,
            parent: bodyPivot,
            segU: 16,
            segV: 10,
            receiveShadow: false
        });
    }

    // ---- 4. Quadruped Digitigrade Legs (+X Rotation Sign Law) ----
    const deg = Math.PI / 180;
    let frontLegTotal = 0.88 * S;
    let rearLegTotal = 0.88 * S;

    for (const [prefix, isFront, zPos] of [['f', true, L.frontZ], ['r', false, L.rearZ]]) {
        const restX = isFront ? 10 : -20;
        const lowerX = isFront ? -16 : 40;
        const ankleX = isFront ? 4 : -20;
        const a1 = restX * deg;
        const a2 = (restX + lowerX) * deg;
        const a3 = (restX + lowerX + ankleX) * deg;
        const cosSum = Math.cos(a1) * 0.42 + Math.cos(a2) * 0.36 + Math.cos(a3) * 0.22;
        const sLeg = torsoSpec.evalAtZ(zPos);
        const originY = sLeg.cy - sLeg.ry * 0.22;
        const totalDrop = (L.hipY + originY - 0.055 * S) / Math.max(0.6, cosSum);
        if (isFront) frontLegTotal = totalDrop; else rearLegTotal = totalDrop;

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, matScales, {
                digitigrade: true,
                upperLen: totalDrop * 0.42,
                lowerLen: totalDrop * 0.36,
                tarsusLen: totalDrop * 0.22,
                rTop: (isFront ? 0.125 : 0.135) * S,
                rJoint: 0.082 * S,
                rEnd: 0.062 * S,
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

            const paw = makeSculptedPawOrHoof(`talon_${prefix}${side}`, 'reptile_talon', {
                primary: matScales, claw: matHorn, pad: matBelly
            }, { scale: S * 1.12 });
            paw.position.set(...leg.footLocalPos);
            paw.rotation.set(...leg.footWorldFlatRot);
            leg.ankleBone.add(paw);

            if (armorTier >= 3) {
                const greaveGeo = makeConformedLimbCuff(leg, {
                    segment: 'lower',
                    yStartFrac: 0.14,
                    yEndFrac: 0.84,
                    clearance: 0.012 * S,
                    flareTop: 0.014 * S,
                    flareBot: 0.008 * S,
                    radialSeg: 10
                });
                const greaveMesh = makeMesh(`dragon_greave_${prefix}${side}`, greaveGeo, matArmor);
                leg.lowerAttachFrame.add(greaveMesh);
            }
        }
    }

    // ---- 5. Skinned Tail, Ridge Spikes & Spade Tail-Tip Blade ----
    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matScales, {
        scale: S,
        style: 'terrestrial',
        name: 'dragon_tail',
        points: [
            [0, 0, 0],
            [0, -0.10 * S, -0.45 * S],
            [0, -0.02 * S, -0.96 * S],
            [0, 0.14 * S, -1.42 * S]
        ],
        radii: [0.135 * S, 0.095 * S, 0.062 * S, 0.032 * S],
        boneCount: 3,
        bonePrefix: 'tail'
    });
    for (const b of tailRes.bones) {
        registerJoint(b, {
            role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'],
            limitsDeg: { x: [-25, 32], y: [-40, 40] }
        });
    }

    // Tail dorsal spikes on first two tail bones
    for (let i = 0; i < 2; i++) {
        const b = tailRes.bones[i];
        const kSz = (0.72 - i * 0.16) * L.hornScale;
        const pts = spineProfile.map(([px, py]) => [px * kSz, py * kSz]);
        const tspGeo = makeBeveledExtrude(pts, 0.018 * S, 0.004 * S, { axis: 'x', bevelSegments: 1 });
        const tspMesh = makeMesh(`dragon_tail_spine_${i}`, tspGeo, matHorn);
        tspMesh.position.set(0, (0.085 - i * 0.02) * S, -0.18 * S);
        b.add(tspMesh);
    }

    // Spade tail-tip blade mounted at [0, 0, 0] on tailRes.tipBone
    const spadePts = [
        [0, 0.04 * S], [0.11 * S, -0.04 * S], [0.15 * S, -0.14 * S],
        [0, -0.34 * S], [-0.15 * S, -0.14 * S], [-0.11 * S, -0.04 * S]
    ];
    const spadeGeo = makeBeveledExtrude(spadePts, 0.022 * S, 0.006 * S, { axis: 'y', bevelSegments: 1 });
    const spadeMesh = markNamedPart(makeMesh('dragon_tail_spade', spadeGeo, matHorn));
    tailRes.tipBone.add(spadeMesh);

    const tailGemGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.028 * S, { wSeg: 6, hSeg: 5, scaleX: 0.75, scaleY: 0.55, scaleZ: 1.65 })), 0.18);
    const tailGem = makeMesh('dragon_tail_crystal', tailGemGeo, matEmissive);
    tailGem.position.set(0, 0.012 * S, -0.14 * S);
    tailRes.tipBone.add(tailGem);

    // ---- 6. Conformed Saddle, Barding, Asymmetric Tack & Stirrups ----
    if (armorTier >= 1) {
        const saddleGeo = makeConformedSaddlePad(torsoSpec, L.saddleZ - 0.22 * S, L.saddleZ + 0.19 * S, {
            thickness: 0.024 * S, clearance: 0.006 * S, spanAngleDeg: 112
        });
        bodyPivot.add(markNamedPart(makeMesh('dragon_saddle_pad', saddleGeo, matLeather)));

        // Sculpted cantle arch behind rider seat (clear of |z - saddleZ| <= 0.14 * S)
        const cantlePt = torsoSpec.evalSurfaceAt(L.saddleZ - 0.18 * S, 0, 0.022 * S);
        const cantleGeo = makeRoundedBox(0.28 * S, 0.11 * S, 0.055 * S, 0.018 * S, 2, 2.3);
        const cantleMesh = makeMesh('dragon_saddle_cantle', cantleGeo, matArmor);
        cantleMesh.position.set(0, cantlePt[1] + 0.042 * S, cantlePt[2]);
        cantleMesh.rotation.set(-0.28, 0, 0);
        bodyPivot.add(cantleMesh);
        cantleGeo.dispose();

        // Sculpted pommel ahead of rider seat
        const pommelPt = torsoSpec.evalSurfaceAt(L.saddleZ + 0.17 * S, 0, 0.020 * S);
        const pommelGeo = makeRoundedBox(0.22 * S, 0.085 * S, 0.050 * S, 0.016 * S, 2, 2.3);
        const pommelMesh = makeMesh('dragon_saddle_pommel', pommelGeo, matArmor);
        pommelMesh.position.set(0, pommelPt[1] + 0.032 * S, pommelPt[2]);
        pommelMesh.rotation.set(0.22, 0, 0);
        bodyPivot.add(pommelMesh);
        pommelGeo.dispose();

        // Asymmetric Right-Flank Expedition Bedroll (conformed along torso surface)
        buildSaddleBedroll('dragon_bedroll_r', torsoSpec, {
            cloth: matCloth, strap: matLeather, buckle: matArmor
        }, {
            scale: S, zCenter: L.saddleZ - 0.26 * S, placement: 'flank_longitudinal', side: 'r', parent: bodyPivot
        });
    }

    if (armorTier >= 2) {
        // Pectoral chest armor plate with round shadow-rune decal
        const chestFrame = torsoSpec.evalSurfaceFrameAt(L.halfL * 0.72, Math.PI, 0.014 * S);
        const pecGeo = makeRoundedBox(0.32 * S, 0.26 * S, 0.055 * S, 0.018 * S, 2, 2.35);
        const pecMesh = markNamedPart(makeMesh('dragon_pectoral_plate', pecGeo, matArmor));
        pecMesh.position.set(0, sFront.cy - sFront.ry * 0.38, L.halfL * 0.80);
        pecMesh.rotation.set(0.55, 0, 0);
        bodyPivot.add(pecMesh);
        pecGeo.dispose();
        mountSurfaceDecal('dragon_chest_rune', pecMesh, crestDecalMat, [0.16 * S, 0.16 * S], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: pecMesh
        });

        // Asymmetric Left-Flank Shadow-Crystal Lantern Pod (Hero Asymmetry #2)
        const podFrame = torsoSpec.evalSurfaceFrameAt(L.saddleZ - 0.22 * S, -Math.PI * 0.38, 0.016 * S);
        const podCapGeo = makeRoundedBox(0.085 * S, 0.14 * S, 0.085 * S, 0.018 * S, 1, 2.4);
        const podMesh = makeMesh('dragon_void_lantern_l', podCapGeo, matArmor);
        podMesh.position.set(...podFrame.pos);
        podMesh.rotation.set(...podFrame.rotLongitudinal);
        bodyPivot.add(podMesh);
        podCapGeo.dispose();

        const podCoreGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.036 * S, { wSeg: 6, hSeg: 5, scaleX: 0.85, scaleY: 1.35, scaleZ: 0.85 })), 0.18);
        const podCore = makeMesh('dragon_void_lantern_core_l', podCoreGeo, matEmissive);
        podCore.position.set(0, 0, 0.022 * S);
        podMesh.add(podCore);

        // Keep chestFrame referenced cleanly for sternal trim lug
        const lugGeo = makeRoundedBox(0.08 * S, 0.04 * S, 0.08 * S, 0.01 * S, 1, 2.4);
        const lugMesh = makeMesh('dragon_sternal_lug', lugGeo, matArmor);
        lugMesh.position.set(0, chestFrame.pos[1] + 0.01 * S, chestFrame.pos[2]);
        bodyPivot.add(lugMesh);
        lugGeo.dispose();
    }

    // ---- 7. Mandatory Mount Sockets, Swinging Stirrups & Analytical Colliders ----
    const seatPt = torsoSpec.evalSurfaceAt(L.saddleZ, 0, 0.034 * S);
    addSocket('rider_seat', bodyPivot, seatPt, [0, 0, 0], { accepts: ['character_rider'] });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const stPivot = mountPivotAtLocal(`stirrup_${side}_pivot`, bodyPivot, [
            sgn * (sMid.rx + 0.022 * S), sMid.cy + 0.05 * S, L.saddleZ + 0.06 * S
        ], {
            role: 'stirrup_swing', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-25, 35], z: [-15, 25] }
        });
        if (armorTier >= 1) {
            const strapGeo = makeRoundedBox(0.026 * S, 0.34 * S, 0.048 * S, 0.008 * S, 1, 2.4);
            const strapMesh = makeMesh(`stirrup_strap_${side}`, strapGeo, matLeather);
            strapMesh.position.set(0, -0.17 * S, 0);
            stPivot.add(strapMesh);
            strapGeo.dispose();

            const ironGeo = makeRoundedBox(0.036 * S, 0.085 * S, 0.095 * S, 0.012 * S, 1, 2.4);
            const ironMesh = makeMesh(`stirrup_iron_${side}`, ironGeo, matArmor);
            ironMesh.position.set(0, -0.34 * S, 0);
            stPivot.add(ironMesh);
            ironGeo.dispose();
        }
        addSocket(`stirrup_${side}`, stPivot, [0, -0.35 * S, 0], [0, 0, 0], { accepts: ['character_foot_ik'] });
        addSocket(`bridle_${side}`, headOffset, [sgn * 0.085 * S, -0.035 * S, L.headLen * 0.68], [0, 0, 0], { accepts: ['reins_anchor'] });
        addSocket(`saddlebag_${side}`, bodyPivot, [sgn * (sRear.rx + 0.03 * S), sRear.cy + 0.06 * S, L.saddleZ - 0.24 * S], [0, sgn * Math.PI * 0.5, 0], { accepts: ['prop_small', 'pickup'] });
    }

    addSocket('head_top', headOffset, [0, 0.16 * S, 0.05 * S], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    const mouthHost = (faceRes && (faceRes.jawHost || faceRes.jawPivot)) || headOffset;
    const mouthPos = (faceRes && faceRes.jawMouthAnchorLocal) ? faceRes.jawMouthAnchorLocal : [0, -0.05 * S, L.headLen * 0.84];
    addSocket('mouth_fx', mouthHost, mouthPos, [0, 0, 0], { accepts: ['vfx_breath'] });

    addAutoCollider(animGroup, { name: 'col_dragon_body', type: 'capsule', parentNode: animGroup, layer: 'creature', axis: 'z' });

    const wingSpanEst = (sWing.rx * 2 + (L.wingHumerus + L.wingRadius + L.wingManus) * 1.65);

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {
            legLength: Number(((frontLegTotal + rearLegTotal) * 0.5).toFixed(4)),
            frontLegLength: Number(frontLegTotal.toFixed(4)),
            rearLegLength: Number(rearLegTotal.toFixed(4)),
            hipHeight: Number(L.hipY.toFixed(4)),
            axleSpan: Number((L.frontZ - L.rearZ).toFixed(4)),
            saddleStraddleWidth: Number((sMid.rx * 2).toFixed(4)),
            riderPelvisPitchDeg: 0,
            stirrupDropY: Number((0.35 * S).toFixed(4)),
            wingSpan: Number(wingSpanEst.toFixed(4))
        }
    });
}