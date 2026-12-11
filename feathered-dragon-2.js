// Asset: feathered_dragon | Pack: mounts_riding | OpenPoly3D V1.0 Recipe
// Archetype: creature_mount (#2B Quadruped Winged Mount) | Rig: quadruped_creature
// Vinyl-Chibi Quetzalcoatl Feathered Dragon with 3-Tier Avian Plumage & Rider Tack

export const meta = {
    id: 'feathered_dragon',
    name: 'Feathered Dragon',
    pack: 'mounts_riding',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rideable_mount', 'equippable_sockets', 'flying_mount'],
    sceneTags: ['mount', 'dragon', 'feathered', 'fantasy', 'quadruped', 'winged'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'quetzal_jade', options: ['quetzal_jade', 'solar_phoenix', 'celestial_azure'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 1.56, min: 1.38, max: 1.74, step: 0.06 },
        wingFold: { type: 'number', group: 'proportion', default: 0.18, min: 0.0, max: 0.78, step: 0.06 },
        armorTier: { type: 'number', group: 'structure', default: 2, min: 0, max: 3, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.18, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Quetzal Sky Sovereign',
            values: { colorway: 'quetzal_jade', accentColor: '', bodyLength: 1.56, wingFold: 0.18, armorTier: 2, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Wild Perched Drake',
            values: { colorway: 'quetzal_jade', accentColor: '', bodyLength: 1.38, wingFold: 0.72, armorTier: 0, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Imperial Sun Dragon',
            values: { colorway: 'solar_phoenix', accentColor: '', bodyLength: 1.74, wingFold: 0.06, armorTier: 3, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Astral Starlight Dragon',
            values: { colorway: 'celestial_azure', accentColor: '#00E5FF', bodyLength: 1.58, wingFold: 0.24, armorTier: 2, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Expedition Sky Rider',
            values: { colorway: 'solar_phoenix', accentColor: '#FF9E2C', bodyLength: 1.62, wingFold: 0.48, armorTier: 1, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['golden_vinyl_ranger', 'sky_knight_lance', 'ancient_temple_perch', 'dragon_egg_nest'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset, mountPivotAtLocal,
        makeRoundedBox, makeSmoothBlob, makeCurvedPatch, makeTaperedTube,
        createCreatureTorsoSpec, makeCreatureHeadLoft, evalCreatureHeadPoint, buildCreatureFacialFeatures,
        buildCreatureNeck, buildCreatureTail, makeConformedHeadArmor, makeConformedSaddlePad, buildSaddleBedroll,
        makeSkinnedLimb, makeConformedLimbCuff, makeSculptedPawOrHoof, blendSeamNormals,
        makeBackMountWingChain, buildAvianWingPlumage, makeFeatherGeo,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['quetzal_jade', 'solar_phoenix', 'celestial_azure'], 'quetzal_jade');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 1.38, 1.74, 1.56);
    const wingFold = clamp(options.wingFold, 0.0, 0.78, 0.18);
    const armorTier = clampInt(options.armorTier, 0, 3, 2);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.18, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, wingFold, armorTier, nightMode, scale: S });

    const PALETTES = {
        quetzal_jade: {
            scales: '#1E6B52', belly: '#E8D5A8',
            featherPrimary: '#248C6A', featherCovert: '#18524A', featherTip: '#D4A24C',
            horn: '#DDD0B8', leather: '#5A3A22', armor: '#D4A24C', cloth: '#C93B4B',
            gem: '#00E5FF', iris: '#FF9E2C'
        },
        solar_phoenix: {
            scales: '#A63429', belly: '#F4D3A1',
            featherPrimary: '#D9532F', featherCovert: '#8C2323', featherTip: '#F4B844',
            horn: '#3A322C', leather: '#4D2E1B', armor: '#E6B84C', cloth: '#2F6FD6',
            gem: '#FF9E2C', iris: '#00E5FF'
        },
        celestial_azure: {
            scales: '#264E86', belly: '#DCE8F5',
            featherPrimary: '#3B78C4', featherCovert: '#1A345E', featherTip: '#B8C4D0',
            horn: '#E8EEF5', leather: '#353B48', armor: '#B8C4D0', cloth: '#6E3B8C',
            gem: '#00E5FF', iris: '#FF3B6B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.quetzal_jade;
    const gemHex = resolveHex(accentColor, pal.gem);

    const len = bodyLength * S;
    const halfL = len * 0.5;
    const L = strictLayout({
        S,
        len,
        halfL,
        chestRx: 0.31 * S,
        chestRy: 0.34 * S,
        hipY: 0.90 * S,
        frontZ: halfL * 0.64,
        rearZ: -halfL * 0.64,
        wingZ: halfL * 0.36,
        saddleZ: -0.06 * S,
        headLen: 0.46 * S,
        neckH: 0.58 * S,
        neckFwd: 0.38 * S,
        wingSpan: (0.31 * 0.78 + 1.42 * (1 - wingFold * 0.55)) * 2 * S
    });

    const matScales = makeMat('mat_dragon_scales', 'organic_skin', {
        color: pal.scales, roughness: 0.48, metalness: 0.06, microKind: 'scales'
    });
    const matBelly = makeMat('mat_dragon_belly', 'primary_surface', {
        color: pal.belly, roughness: 0.62, metalness: 0.02, microKind: 'hide_wrinkle'
    });
    const matFeatherPrimary = makeMat('mat_feather_primary', 'cloth_accent', {
        color: pal.featherPrimary, roughness: 0.54, metalness: 0.04
    });
    const matFeatherCovert = makeMat('mat_feather_covert', 'secondary_trim', {
        color: pal.featherCovert, roughness: 0.62, metalness: 0.03
    });
    const matFeatherTip = makeMat('mat_feather_tip', 'secondary_trim', {
        color: pal.featherTip, roughness: 0.42, metalness: 0.16
    });
    const matHorn = makeMat('mat_dragon_horn', 'stone_mineral', {
        color: pal.horn, roughness: 0.56, metalness: 0.04, microKind: 'horn_bone'
    });
    const matLeather = makeMat('mat_dragon_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.74, metalness: 0.04, microKind: 'leather'
    });
    const matArmor = makeMat('mat_dragon_armor', 'metal_hardware', {
        color: pal.armor, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matCloth = makeMat('mat_dragon_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGem = makeMat('mat_dragon_gem', 'emissive_core', {
        color: gemHex, roughness: 0.10, metalness: 0.12,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.22,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.quetzal_jade;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_dragon_scales) matByName.mat_dragon_scales.color.set(p.scales);
        if (matByName.mat_dragon_belly) matByName.mat_dragon_belly.color.set(p.belly);
        if (matByName.mat_feather_primary) matByName.mat_feather_primary.color.set(p.featherPrimary);
        if (matByName.mat_feather_covert) matByName.mat_feather_covert.color.set(p.featherCovert);
        if (matByName.mat_feather_tip) matByName.mat_feather_tip.color.set(p.featherTip);
        if (matByName.mat_dragon_horn) matByName.mat_dragon_horn.color.set(p.horn);
        if (matByName.mat_dragon_leather) matByName.mat_dragon_leather.color.set(p.leather);
        if (matByName.mat_dragon_armor) matByName.mat_dragon_armor.color.set(p.armor);
        if (matByName.mat_dragon_cloth) matByName.mat_dragon_cloth.color.set(p.cloth);
        if (matByName.mat_dragon_gem) {
            matByName.mat_dragon_gem.color.set(g);
            setDayEmissive(matByName.mat_dragon_gem, g, 0.22);
            setNightEmissive(matByName.mat_dragon_gem, g, 1.45);
        }
    });

    // 1. Root Pivot & 3-Zone Anatomical Dragon Torso
    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-22, 22], y: [-38, 38], z: [-18, 18] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.84, 0.94, 0.045 * S, {
        proportionMode: 'heroic_steed',
        dorsalRidge: 0.05,
        sternalKeel: 0.14,
        bellyFlat: 0.10,
        muscleProfile: { pectoralBulge: 0.12, ribFluting: 0.04, flankTuck: 0.08, haunchFlare: 0.10 }
    });
    const torsoMesh = markNamedPart(makeMesh('dragon_torso', torsoSpec.makeTorsoGeo({ tubularSeg: 18, radialSeg: 14 }), matScales));
    bodyPivot.add(torsoMesh);

    // Ventral Belly Scutes (strictly inside [-0.72*halfL, +0.72*halfL])
    for (let i = 0; i < 5; i++) {
        const zScute = (-0.64 + i * 0.32) * L.halfL;
        const sSlice = torsoSpec.evalAtZ(zScute);
        const scuteGeo = makeCurvedPatch(sSlice.rx * 1.18, 0.19 * S, 0.016 * S, 1.45, 0.25, { segX: 6, segY: 3, oval: 0.35 });
        const scute = makeMesh(`belly_scute_${i + 1}`, scuteGeo, matBelly);
        scute.position.set(0, sSlice.botY + 0.010 * S, zScute);
        scute.rotation.x = Math.PI * 0.5;
        bodyPivot.add(scute);
        scuteGeo.dispose();
    }

    // Static Scapula & Haunch Musculature (seam-blended to torso)
    for (const [tag, zPos, rScale] of [['front', L.frontZ, 1.0], ['rear', L.rearZ, 1.06]]) {
        const sZone = torsoSpec.evalAtZ(zPos);
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const musGeo = makeSmoothBlob(0.145 * S * rScale, { wSeg: 10, hSeg: 8, amp: 0.05, scaleX: 0.72, scaleY: 1.08, scaleZ: 1.24 });
            const mus = makeMesh(`muscle_${tag}_${side}`, musGeo, matScales);
            mus.position.set(sgn * (sZone.rx * 0.68), sZone.cy - 0.02 * S, zPos);
            bodyPivot.add(mus);
            mus.updateMatrixWorld(true);
            torsoMesh.updateMatrixWorld(true);
            blendSeamNormals(mus, mus.matrixWorld, torsoMesh, torsoMesh.matrixWorld, 0.06 * S);
            musGeo.dispose();
        }
    }

    // Dorsal Croup Plumes (strictly behind rider seat clearance |z - saddleZ| > 0.18*S)
    for (let i = 0; i < 3; i++) {
        const zPlume = L.saddleZ - (0.30 + i * 0.13) * S;
        if (zPlume < -L.halfL * 0.80) continue;
        const pTop = torsoSpec.evalSurfaceAt(zPlume, 0, -0.008 * S);
        const fGeo = makeFeatherGeo((0.20 - i * 0.025) * S, 0.062 * S, 0.012 * S, { segL: 4, ringPts: 6, droop: 0.18, style: 'plume_phoenix' });
        const plume = makeMesh(`croup_plume_${i + 1}`, fGeo, i % 2 === 0 ? matFeatherPrimary : matFeatherTip);
        plume.position.set(pTop[0], pTop[1], pTop[2]);
        plume.rotation.set(0.32, Math.PI, 0);
        bodyPivot.add(plume);
        fGeo.dispose();
    }

    // 2. Skinned Neck, Mane Plumes, Ventral Throat Scutes & Draconic Head
    const headSpec = {
        headProfile: 'draconic',
        headLen: L.headLen,
        craniumW: 0.23 * S,
        craniumH: 0.22 * S,
        snoutW: 0.14 * S,
        snoutH: 0.125 * S,
        snoutDrop: 0.022 * S,
        browRidge: 0.032 * S,
        cheekboneFlare: 0.024 * S
    };

    const neckRes = buildCreatureNeck(torsoSpec, bodyPivot, matScales, {
        scale: S,
        name: 'dragon_neck',
        zNeck: L.halfL * 0.80,
        neckH: L.neckH,
        neckFwd: L.neckFwd,
        rBase: 0.175 * S,
        rMid: 0.135 * S,
        rTip: 0.105 * S,
        craniumW: headSpec.craniumW,
        craniumH: headSpec.craniumH,
        boneCount: 3
    });

    // Dorsal Neck Mane Plumes via evalNeckAt (auto-targets bones[0..boneCount-2])
    const maneU = [0.22, 0.42, 0.62, 0.78];
    for (let i = 0; i < maneU.length; i++) {
        const info = neckRes.evalNeckAt(maneU[i], -0.006 * S);
        const fLen = (0.24 - i * 0.022) * S;
        const fGeo = makeFeatherGeo(fLen, 0.068 * S, 0.012 * S, { segL: 4, ringPts: 6, droop: 0.22, style: 'plume_phoenix' });
        const maneF = makeMesh(`neck_mane_plume_${i + 1}`, fGeo, i % 2 === 0 ? matFeatherPrimary : matFeatherTip);
        maneF.position.set(...info.localPos);
        maneF.rotation.set(-0.38, Math.PI, 0);
        info.bone.add(maneF);
        fGeo.dispose();
    }

    // Ventral Throat Scutes via evalNeckSurfaceAt(u, Math.PI, offset)
    const throatU = [0.24, 0.44, 0.64, 0.80];
    for (let i = 0; i < throatU.length; i++) {
        const tInfo = neckRes.evalNeckSurfaceAt(throatU[i], Math.PI, 0.004 * S);
        const tGeo = makeCurvedPatch((0.15 - i * 0.014) * S, 0.088 * S, 0.012 * S, 1.5, 0.2, { segX: 6, segY: 3, oval: 0.3 });
        const tPlate = makeMesh(`throat_scute_${i + 1}`, tGeo, matBelly);
        tPlate.position.set(...tInfo.localPos);
        tPlate.rotation.set(tInfo.rotX, 0, 0);
        tInfo.bone.add(tPlate);
        tGeo.dispose();
    }

    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckRes.tipBone, [0, 0, 0], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-30, 35], y: [-50, 50], z: [-22, 22] }
    }));
    const headOffset = makeBoneOffset(headPivot, 'head_pitch_offset', [0.16, 0, 0], [0, 0, 0], { isPreview: false });
    const headMesh = markNamedPart(makeMesh('dragon_head', makeCreatureHeadLoft(headSpec), matScales));
    headOffset.add(headMesh);

    const faceRes = buildCreatureFacialFeatures(
        headSpec,
        headMesh,
        headPivot,
        { skin: matScales, primary: matScales, trim: matBelly, horn: matHorn },
        {
            faceHost: headOffset,
            archetypeRole: 'draconic',
            irisColor: pal.iris,
            pupilShape: 'slit',
            hasArticulatedJaw: true,
            fangPairs: 2,
            jawOpenRatio: 0.08
        }
    );

    // Swept Horns & Quetzalcoatl Feathered Crown Crest
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const hRoot = evalCreatureHeadPoint(headSpec, 0.24, sgn * 34, -0.012 * S);
        const hornPts = [
            [0, 0, 0],
            [sgn * 0.055 * S, 0.085 * S, -0.10 * S],
            [sgn * 0.095 * S, 0.145 * S, -0.22 * S],
            [sgn * 0.075 * S, 0.195 * S, -0.32 * S]
        ];
        const hornGeo = makeTaperedTube(hornPts, [0.032 * S, 0.024 * S, 0.015 * S, 0.005 * S], 10, 8);
        const hornMesh = markNamedPart(makeMesh(`dragon_horn_${side}`, hornGeo, matHorn));
        hornMesh.position.set(...hRoot);
        headOffset.add(hornMesh);
        hornGeo.dispose();

        // Hero Asymmetry #1: Royal Gilded Horn Band on Right Horn
        if (side === 'r') {
            const bandGeo = makeRoundedBox(0.056 * S, 0.028 * S, 0.056 * S, 0.010 * S, 1, 2.5);
            const band = makeMesh('horn_gilded_band_r', bandGeo, matArmor);
            band.position.set(hRoot[0] + sgn * 0.055 * S, hRoot[1] + 0.085 * S, hRoot[2] - 0.10 * S);
            band.rotation.set(0.65, 0, -0.42);
            headOffset.add(band);
            bandGeo.dispose();
        }

        // Feathered Cheek & Crown Plumes (3 per side)
        for (let k = 0; k < 3; k++) {
            const az = 22 + k * 24;
            const cPt = evalCreatureHeadPoint(headSpec, 0.16 + k * 0.06, sgn * az, -0.008 * S);
            const pfGeo = makeFeatherGeo((0.22 - k * 0.03) * S, 0.052 * S, 0.010 * S, {
                segL: 4, ringPts: 6, droop: 0.16, curveX: sgn * 0.14, side, style: 'plume_phoenix'
            });
            const pf = makeMesh(`crown_plume_${side}_${k + 1}`, pfGeo, k === 1 ? matFeatherTip : matFeatherPrimary);
            pf.position.set(...cPt);
            pf.rotation.set(0.28 - k * 0.12, Math.PI + sgn * (0.22 + k * 0.14), sgn * 0.15);
            headOffset.add(pf);
            pfGeo.dispose();
        }
    }

    // Brow Arcane Gem & Conformed Chamfron (Armor Tier >= 2)
    const browPt = evalCreatureHeadPoint(headSpec, 0.34, 0, armorTier >= 2 ? 0.048 * S : 0.010 * S);
    const rGem = 0.022 * S;
    const browGemGeo = makeSmoothBlob(rGem, { wSeg: 8, hSeg: 6, scaleX: 0.85, scaleY: 0.65, scaleZ: 1.35 });
    const browGem = makeMesh('dragon_brow_gem', browGemGeo, matGem);
    browGem.position.set(...browPt);
    headOffset.add(browGem);
    browGemGeo.dispose();

    if (armorTier >= 2) {
        const chamfronGeo = makeConformedHeadArmor(headSpec, {
            tStart: 0.24, tEnd: 0.74, clearance: 0.012 * S, thickness: 0.014 * S,
            spanAngleDeg: 72, crestHeight: 0.018 * S
        });
        headOffset.add(markNamedPart(makeMesh('dragon_chamfron', chamfronGeo, matArmor)));
        chamfronGeo.dispose();
    }

    // 3. Articulated Feathered Wings (makeBackMountWingChain + buildAvianWingPlumage)
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const sWing = torsoSpec.evalAtZ(L.wingZ);
        const scapulaPos = [sgn * (sWing.rx * 0.78), sWing.topY - 0.055 * S, L.wingZ];
        const chain = makeBackMountWingChain(side, bodyPivot, {
            space: 'creature_body',
            wingType: 'avian',
            scale: S,
            archScale: 1.05,
            scapulaPos,
            humerusLength: 0.44 * S,
            radiusLength: 0.56 * S,
            manusLength: 0.42 * S,
            foldAmount: wingFold
        });

        buildAvianWingPlumage(
            chain,
            { primary: matFeatherPrimary, covert: matFeatherCovert, tip: matFeatherTip, frame: matScales },
            {
                scale: S,
                style: 'plume_phoenix',
                scapularCount: 4,
                secondaryCount: 6,
                primaryCount: 6,
                chordScale: 1.08
            }
        );

        if (armorTier >= 2) {
            const wGuardGeo = makeCurvedPatch(0.16 * S, 0.13 * S, 0.016 * S, 1.6, 0.6, { segX: 6, segY: 4, oval: 0.4 });
            const wGuard = makeMesh(`wing_pauldron_${side}`, wGuardGeo, matArmor);
            wGuard.position.set(sgn * 0.05 * S, 0.032 * S, 0.015 * S);
            wGuard.rotation.set(-Math.PI * 0.44, 0, sgn * 0.25);
            chain.shoulderHost.add(wGuard);
            wGuardGeo.dispose();

            const wGemGeo = makeSmoothBlob(0.018 * S, { wSeg: 8, hSeg: 6, scaleX: 1.1, scaleY: 0.6, scaleZ: 1.1 });
            const wGem = makeMesh(`wing_gem_${side}`, wGemGeo, matGem);
            wGem.position.set(sgn * 0.05 * S, 0.046 * S, 0.025 * S);
            chain.shoulderHost.add(wGem);
            wGemGeo.dispose();
        }
    }

    // 4. Quadruped Digitigrade Legs (+X Rotation Sign Law & Grounded Talons)
    const deg = Math.PI / 180;
    let frontLegLen = 0;
    let rearLegLen = 0;
    for (const [prefix, isFront, zPos] of [['f', true, L.frontZ], ['r', false, L.rearZ]]) {
        const restX = isFront ? 11 : -20;
        const lowerX = isFront ? -15 : 40;
        const ankleX = isFront ? 4 : -20;
        const a1 = restX * deg;
        const a2 = (restX + lowerX) * deg;
        const a3 = (restX + lowerX + ankleX) * deg;
        const cosSum = Math.cos(a1) * 0.42 + Math.cos(a2) * 0.36 + Math.cos(a3) * 0.22;
        const sLeg = torsoSpec.evalAtZ(zPos);
        const originY = sLeg.cy - sLeg.ry * 0.22;
        const totalDrop = (L.hipY + originY - 0.055 * S) / Math.max(0.6, cosSum);
        if (isFront) frontLegLen = totalDrop;
        else rearLegLen = totalDrop;

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, matScales, {
                digitigrade: true,
                upperLen: totalDrop * 0.42,
                lowerLen: totalDrop * 0.36,
                tarsusLen: totalDrop * 0.22,
                rTop: (isFront ? 0.118 : 0.128) * S,
                chubbyFlare: 0.18,
                rJoint: 0.076 * S,
                rEnd: 0.058 * S,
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

            const talon = makeSculptedPawOrHoof(`talon_${prefix}${side}`, 'reptile_talon', {
                primary: matScales, claw: matHorn, pad: matBelly
            }, { scale: S * 1.04 });
            talon.position.set(...leg.footLocalPos);
            talon.rotation.set(...leg.footWorldFlatRot);
            leg.ankleBone.add(talon);

            if (armorTier >= 3) {
                const cuffGeo = makeConformedLimbCuff(leg, {
                    segment: 'lower', yStartFrac: 0.18, yEndFrac: 0.78,
                    clearance: 0.012 * S, flareTop: 0.014 * S, flareBot: 0.008 * S
                });
                const cuff = makeMesh(`leg_greave_${prefix}${side}`, cuffGeo, matArmor);
                leg.lowerAttachFrame.add(cuff);
                cuffGeo.dispose();
            }
        }
    }

    // 5. Skinned Dragon Tail & Staggered 5-Feather Tail Fan
    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matScales, {
        scale: S,
        style: 'terrestrial',
        name: 'dragon_tail',
        length: 1.05 * S,
        droopY: -0.14 * S,
        rBase: 0.135 * S,
        rMid: 0.075 * S,
        rTip: 0.032 * S,
        boneCount: 3,
        bonePrefix: 'tail'
    });
    for (const b of tailRes.bones) {
        registerJoint(b, {
            role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'],
            limitsDeg: { x: [-25, 30], y: [-38, 38] }
        });
    }

    // 5-Feather Quetzalcoatl Tail Fan (vertically staggered by ±0.008*S to prevent root Z-fighting)
    const fanAngles = [-0.58, -0.29, 0.0, 0.29, 0.58];
    for (let i = 0; i < fanAngles.length; i++) {
        const ang = fanAngles[i];
        const isCenter = i === 2;
        const fLen = (isCenter ? 0.40 : (Math.abs(i - 2) === 1 ? 0.35 : 0.28)) * S;
        const fMat = isCenter ? matFeatherTip : (Math.abs(i - 2) === 1 ? matFeatherPrimary : matFeatherCovert);
        const fGeo = makeFeatherGeo(fLen, 0.082 * S, 0.012 * S, {
            segL: 4, ringPts: 6, droop: 0.10, side: ang < 0 ? 'r' : 'l', style: 'plume_phoenix'
        });
        const tailF = makeMesh(`tail_fan_feather_${i + 1}`, fGeo, fMat);
        tailF.position.set(0, (i - 2) * 0.008 * S, 0);
        tailF.rotation.set(0.06, Math.PI + ang, 0);
        tailRes.tipBone.add(tailF);
        fGeo.dispose();
    }

    if (armorTier >= 3 && tailRes.bones[1]) {
        const tRingGeo = makeRoundedBox(0.165 * S, 0.165 * S, 0.055 * S, 0.032 * S, 1, 2.6);
        const tRing = makeMesh('tail_gilded_clasp', tRingGeo, matArmor);
        tailRes.bones[1].add(tRing);
        tRingGeo.dispose();
    }

    // 6. Rider Tack, Conformed Saddle, Hero Asymmetry #2 (Bedroll + Satchel) & Chestplate
    const sMid = torsoSpec.evalAtZ(L.saddleZ);
    if (armorTier >= 1) {
        const padGeo = makeConformedSaddlePad(torsoSpec, L.saddleZ - 0.20 * S, L.saddleZ + 0.18 * S, {
            thickness: 0.022 * S, clearance: 0.008 * S
        });
        bodyPivot.add(markNamedPart(makeMesh('dragon_saddle_pad', padGeo, matLeather)));
        padGeo.dispose();

        // Sculpted Pommel & Cantle Ridges
        for (const [label, zArch, lift] of [['pommel', L.saddleZ + 0.16 * S, 0.065 * S], ['cantle', L.saddleZ - 0.18 * S, 0.075 * S]]) {
            const pL = torsoSpec.evalSurfaceAt(zArch, 0.62, 0.026 * S);
            const pC = torsoSpec.evalSurfaceAt(zArch, 0.0, 0.026 * S + lift);
            const pR = torsoSpec.evalSurfaceAt(zArch, -0.62, 0.026 * S);
            const archGeo = makeTaperedTube([pL, pC, pR], [0.022 * S, 0.032 * S, 0.022 * S], 10, 8);
            bodyPivot.add(makeMesh(`saddle_${label}`, archGeo, armorTier >= 2 ? matArmor : matLeather));
            archGeo.dispose();
        }

        // Hero Asymmetry #2: Rolled Bedroll on Right Flank + Brass-Clasped Satchel on Left Flank
        buildSaddleBedroll('dragon_bedroll_r', torsoSpec, { cloth: matCloth, strap: matLeather, buckle: matArmor }, {
            scale: S, zCenter: L.saddleZ - 0.24 * S, placement: 'flank_longitudinal', side: 'r', parent: bodyPivot
        });

        const sSatchel = torsoSpec.evalSurfaceFrameAt(L.saddleZ - 0.20 * S, 1.05, 0.032 * S);
        const satchelGeo = makeRoundedBox(0.08 * S, 0.16 * S, 0.18 * S, 0.022 * S, 2, 2.3);
        const satchel = makeMesh('dragon_satchel_l', satchelGeo, matLeather);
        satchel.position.set(...sSatchel.pos);
        satchel.rotation.set(0.05, 0.12, -0.45);
        bodyPivot.add(satchel);
        satchelGeo.dispose();

        const claspGeo = makeRoundedBox(0.024 * S, 0.044 * S, 0.052 * S, 0.008 * S, 1, 2.4);
        const clasp = makeMesh('dragon_satchel_clasp_l', claspGeo, matArmor);
        clasp.position.set(sSatchel.pos[0] + 0.038 * S, sSatchel.pos[1] - 0.01 * S, sSatchel.pos[2]);
        clasp.rotation.set(0.05, 0.12, -0.45);
        bodyPivot.add(clasp);
        claspGeo.dispose();
    }

    // Chest Breastplate & Arcane Core Medallion (Armor Tier >= 2)
    if (armorTier >= 2) {
        const chestPt = torsoSpec.evalSurfaceAt(L.halfL * 0.78, Math.PI * 0.88, 0.016 * S);
        const plateGeo = makeCurvedPatch(0.28 * S, 0.22 * S, 0.022 * S, 1.35, 0.85, { segX: 6, segY: 4, oval: 0.45 });
        const chestPlate = markNamedPart(makeMesh('dragon_breastplate', plateGeo, matArmor));
        chestPlate.position.set(0, chestPt[1] + 0.06 * S, L.halfL * 0.86);
        chestPlate.rotation.x = 0.48;
        bodyPivot.add(chestPlate);
        plateGeo.dispose();

        const cGemGeo = makeSmoothBlob(0.034 * S, { wSeg: 8, hSeg: 6, scaleX: 1.0, scaleY: 1.25, scaleZ: 0.65 });
        const cGem = makeMesh('dragon_chest_gem', cGemGeo, matGem);
        cGem.position.set(0, chestPt[1] + 0.065 * S, L.halfL * 0.895);
        cGem.rotation.x = 0.48;
        bodyPivot.add(cGem);
        cGemGeo.dispose();
    }

    // 7. Strongly-Bound Mount Sockets, Swinging Stirrups & Analytical Colliders
    const seatPt = torsoSpec.evalSurfaceAt(L.saddleZ, 0, (armorTier >= 1 ? 0.034 : 0.014) * S);
    addSocket('rider_seat', bodyPivot, seatPt, [0, 0, 0], { accepts: ['character_rider'] });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const stPivot = mountPivotAtLocal(`stirrup_${side}_pivot`, bodyPivot, [sgn * (sMid.rx + 0.025 * S), sMid.cy + 0.04 * S, L.saddleZ + 0.04 * S], {
            role: 'stirrup_swing', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-25, 35], z: [-15, 25] }
        });
        if (armorTier >= 1) {
            const strapGeo = makeRoundedBox(0.024 * S, 0.30 * S, 0.038 * S, 0.008 * S, 1, 2.4);
            const strap = makeMesh(`stirrup_strap_${side}`, strapGeo, matLeather);
            strap.position.set(0, -0.15 * S, 0);
            stPivot.add(strap);
            strapGeo.dispose();

            const ironGeo = makeRoundedBox(0.034 * S, 0.075 * S, 0.095 * S, 0.012 * S, 1, 2.5);
            const iron = makeMesh(`stirrup_iron_${side}`, ironGeo, matArmor);
            iron.position.set(0, -0.32 * S, 0);
            stPivot.add(iron);
            ironGeo.dispose();
        }
        addSocket(`stirrup_${side}`, stPivot, [0, -0.34 * S, 0], [0, 0, 0], { accepts: ['character_foot_ik'] });
        addSocket(`bridle_${side}`, headOffset, [sgn * 0.075 * S, -0.035 * S, L.headLen * 0.68], [0, 0, 0], { accepts: ['reins_anchor'] });
        addSocket(`saddlebag_${side}`, bodyPivot, [sgn * (sMid.rx + 0.04 * S), sMid.cy + 0.02 * S, L.saddleZ - 0.20 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    }

    addSocket('head_top', headOffset, [0, 0.14 * S, 0.04 * S], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    const mouthHost = (faceRes && faceRes.jawHost) ? faceRes.jawHost : headOffset;
    const mouthPos = (faceRes && faceRes.jawMouthAnchorLocal) ? faceRes.jawMouthAnchorLocal : [0, -0.04 * S, L.headLen * 0.80];
    addSocket('mouth_fx', mouthHost, mouthPos, [0, 0, 0], { accepts: ['vfx_breath'] });

    addAutoCollider(animGroup, { name: 'col_dragon_body', type: 'capsule', parentNode: animGroup, layer: 'creature', axis: 'z' });
    addAutoCollider(headMesh, { name: 'col_dragon_head', type: 'sphere', parentNode: headPivot, layer: 'creature' });

    const avgLeg = (frontLegLen + rearLegLen) * 0.5;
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
            frontLegLength: Number(frontLegLen.toFixed(4)),
            rearLegLength: Number(rearLegLen.toFixed(4)),
            hipHeight: Number(L.hipY.toFixed(4)),
            axleSpan: Number((L.frontZ - L.rearZ).toFixed(4)),
            saddleStraddleWidth: Number((sMid.rx * 2).toFixed(4)),
            riderPelvisPitchDeg: 0,
            stirrupDropY: Number((0.34 * S).toFixed(4)),
            wingSpan: Number(L.wingSpan.toFixed(4))
        }
    });
}