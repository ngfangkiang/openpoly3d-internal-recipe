// Asset: feathered_dragon | Pack: mounts_riding | OpenPoly3D V1.0 Recipe
// Archetype: creature_mount (quadruped_creature) | Winged Feathered Sky Dragon Mount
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
    affordances: ['rideable_mount', 'flying_mount', 'equippable_sockets'],
    sceneTags: ['mount', 'dragon', 'feathered', 'winged', 'fantasy', 'quadruped'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'emerald_quetzal', options: ['emerald_quetzal', 'solar_phoenix', 'celestial_jade'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 1.56, min: 1.38, max: 1.74, step: 0.06 },
        armorTier: { type: 'number', group: 'structure', default: 2, min: 0, max: 3, step: 1 },
        wingFold: { type: 'number', group: 'state', default: 0.12, min: 0.0, max: 0.85, step: 0.05 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.86, max: 1.18, step: 0.04 }
    },
    presets: {
        default_hero: { label: 'Emerald Quetzal', values: { colorway: 'emerald_quetzal', accentColor: '', bodyLength: 1.56, armorTier: 2, wingFold: 0.12, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Wild Fledgling', values: { colorway: 'emerald_quetzal', accentColor: '', bodyLength: 1.38, armorTier: 0, wingFold: 0.72, nightMode: false, scale: 0.86 } },
        grand_max: { label: 'Solar War Dragon', values: { colorway: 'solar_phoenix', accentColor: '', bodyLength: 1.74, armorTier: 3, wingFold: 0.05, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Celestial Nightwing', values: { colorway: 'celestial_jade', accentColor: '#00E5FF', bodyLength: 1.58, armorTier: 2, wingFold: 0.18, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Perched Courier', values: { colorway: 'solar_phoenix', accentColor: '#FF9E2C', bodyLength: 1.62, armorTier: 1, wingFold: 0.65, nightMode: false, scale: 1.02 } }
    },
    relatedAssets: ['sky_rider_paladin', 'sunstone_dragon_lance', 'ancient_roost_perch', 'quetzal_feather_banner'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset, mountPivotAtLocal,
        createCreatureTorsoSpec, makeCreatureHeadLoft, evalCreatureHeadPoint, buildCreatureFacialFeatures,
        buildCreatureNeck, buildCreatureTail,
        makeConformedHeadArmor, makeConformedSaddlePad, makeConformedLimbCuff, buildSaddleBedroll,
        makeSkinnedLimb, makeSculptedPawOrHoof, makeBackMountWingChain, buildAvianWingPlumage,
        makeFeatherGeo, makeCurvedPatch, makeTaperedTube, makeSmoothBlob, makeRoundedBox, makeLatheProfile,
        makeCanvasDecal, mountSurfaceDecal, blendSeamNormals,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['emerald_quetzal', 'solar_phoenix', 'celestial_jade'], 'emerald_quetzal');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 1.38, 1.74, 1.56);
    const armorTier = clampInt(options.armorTier, 0, 3, 2);
    const wingFold = clamp(options.wingFold, 0.0, 0.85, 0.12);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.86, 1.18, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, armorTier, wingFold, nightMode, scale: S });

    const PALETTES = {
        emerald_quetzal: {
            scale: '#2B7A58', belly: '#E8D4A2', featherPri: '#1F9B78', featherCov: '#34B88A',
            featherTip: '#D9483B', horn: '#D8C7A0', leather: '#5A3A22', armor: '#D4A24C',
            gem: '#00E5FF', iris: '#FFB830'
        },
        solar_phoenix: {
            scale: '#A8382B', belly: '#F2D59B', featherPri: '#D65A28', featherCov: '#F08C2E',
            featherTip: '#FFD15C', horn: '#E6D6B8', leather: '#4F2B1D', armor: '#E6B84C',
            gem: '#FF9E2C', iris: '#FFE066'
        },
        celestial_jade: {
            scale: '#2B4B7A', belly: '#DCE4F0', featherPri: '#3A6FB5', featherCov: '#68A8E0',
            featherTip: '#C8E6FF', horn: '#C8D0DC', leather: '#332B3A', armor: '#B8C4D0',
            gem: '#00E5FF', iris: '#7CEBFF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.emerald_quetzal;
    const gemHex = resolveHex(accentColor, pal.gem);

    const L = strictLayout({
        S,
        len: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.30 * S,
        chestRy: 0.33 * S,
        hipY: 0.90 * S,
        frontZ: bodyLength * 0.31 * S,
        rearZ: -bodyLength * 0.32 * S,
        wingShoulderZ: bodyLength * 0.22 * S,
        saddleZ: -0.06 * S,
        headLen: 0.46 * S,
        neckH: 0.50 * S,
        neckFwd: 0.36 * S,
        wingHumLen: 0.42 * S,
        wingRadLen: 0.50 * S,
        wingManLen: 0.36 * S
    });

    const matScale = makeMat('mat_dragon_scale', 'organic_skin', {
        color: pal.scale, roughness: 0.46, metalness: 0.06, microKind: 'scales'
    });
    const matBelly = makeMat('mat_dragon_belly', 'secondary_trim', {
        color: pal.belly, roughness: 0.54, metalness: 0.02, microKind: 'hide_wrinkle'
    });
    const matFeatherPri = makeMat('mat_dragon_feather_pri', 'primary_surface', {
        color: pal.featherPri, roughness: 0.64, metalness: 0.04, microKind: 'cloth_fold'
    });
    const matFeatherCov = makeMat('mat_dragon_feather_cov', 'cloth_accent', {
        color: pal.featherCov, roughness: 0.60, metalness: 0.04, microKind: 'cloth_fold'
    });
    const matFeatherTip = makeMat('mat_dragon_feather_tip', 'cloth_accent', {
        color: pal.featherTip, roughness: 0.58, metalness: 0.04
    });
    const matHorn = makeMat('mat_dragon_horn', 'stone_mineral', {
        color: pal.horn, roughness: 0.44, metalness: 0.04, microKind: 'horn_bone'
    });
    const matLeather = makeMat('mat_dragon_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.74, metalness: 0.04, microKind: 'leather'
    });
    const matArmor = makeMat('mat_dragon_armor', 'metal_hardware', {
        color: pal.armor, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGem = makeMat('mat_dragon_gem', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.12,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.22,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_dragon_crest_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.42;
        ctx.fillStyle = '#3A2316';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.armor;
        ctx.lineWidth = w * 0.055;
        ctx.stroke();
        ctx.strokeStyle = gemHex;
        ctx.lineWidth = w * 0.032;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.66, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = pal.armor;
        ctx.beginPath();
        ctx.moveTo(cx, cy - r * 0.46);
        ctx.lineTo(cx + r * 0.30, cy + r * 0.10);
        ctx.lineTo(cx, cy + r * 0.42);
        ctx.lineTo(cx - r * 0.30, cy + r * 0.10);
        ctx.closePath();
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.36, metalness: 0.35 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.emerald_quetzal;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_dragon_scale) matByName.mat_dragon_scale.color.set(p.scale);
        if (matByName.mat_dragon_belly) matByName.mat_dragon_belly.color.set(p.belly);
        if (matByName.mat_dragon_feather_pri) matByName.mat_dragon_feather_pri.color.set(p.featherPri);
        if (matByName.mat_dragon_feather_cov) matByName.mat_dragon_feather_cov.color.set(p.featherCov);
        if (matByName.mat_dragon_feather_tip) matByName.mat_dragon_feather_tip.color.set(p.featherTip);
        if (matByName.mat_dragon_horn) matByName.mat_dragon_horn.color.set(p.horn);
        if (matByName.mat_dragon_leather) matByName.mat_dragon_leather.color.set(p.leather);
        if (matByName.mat_dragon_armor) matByName.mat_dragon_armor.color.set(p.armor);
        if (matByName.mat_dragon_gem) {
            matByName.mat_dragon_gem.color.set(g);
            setDayEmissive(matByName.mat_dragon_gem, g, 0.22);
            setNightEmissive(matByName.mat_dragon_gem, g, 1.45);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-22, 22], y: [-35, 35], z: [-18, 18] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.80, 0.90, 0.05 * S, {
        proportionMode: 'heroic_steed',
        dorsalRidge: 0.06,
        sternalKeel: 0.14,
        bellyFlat: 0.10,
        muscleProfile: { pectoralBulge: 0.14, ribFluting: 0.06, flankTuck: 0.10, haunchFlare: 0.14 }
    });
    const torsoMesh = markNamedPart(makeMesh('dragon_torso', torsoSpec.makeTorsoGeo(), matScale));
    bodyPivot.add(torsoMesh);

    const sMid = torsoSpec.evalAtZ(L.saddleZ);
    const sWing = torsoSpec.evalAtZ(L.wingShoulderZ);

    // Ventral countershaded belly scutes strictly inside [-0.68*halfL, +0.68*halfL]
    for (let i = 0; i < 7; i++) {
        const u = -0.66 + (i / 6) * 1.32;
        const z = L.halfL * u;
        const sl = torsoSpec.evalAtZ(z);
        const scuteGeo = makeCurvedPatch(sl.rx * 1.18, L.len * 0.115, 0.014 * S, 1.85 / S, 0.35 / S, { segX: 6, segY: 3, oval: 0.32 });
        const scute = makeMesh(`dragon_belly_scute_${i + 1}`, scuteGeo, matBelly);
        scute.position.set(0, sl.botY + 0.005 * S, z);
        scute.rotation.x = Math.PI * 0.5;
        bodyPivot.add(scute);
        scuteGeo.dispose();
    }

    // Rear croup dorsal plumes strictly behind rider seat clearance (|z - saddleZ| > 0.16*S)
    for (let i = 0; i < 3; i++) {
        const z = L.saddleZ - (0.32 + i * 0.12) * S;
        if (z > -L.halfL * 0.82) {
            const pt = torsoSpec.evalSurfaceAt(z, 0, -0.012 * S);
            const fGeo = makeFeatherGeo((0.20 - i * 0.025) * S, (0.062 - i * 0.006) * S, 0.010 * S, {
                segL: 5, ringPts: 6, droop: 0.03 * S, style: 'plume_phoenix'
            });
            const plume = makeMesh(`dragon_croup_plume_${i + 1}`, fGeo, i === 1 ? matFeatherTip : matFeatherCov);
            plume.position.set(pt[0], pt[1], pt[2]);
            plume.rotation.set(0.42 + i * 0.08, Math.PI, 0);
            bodyPivot.add(plume);
            fGeo.dispose();
        }
    }

    // Chest breastplate gorget (armorTier >= 2)
    if (armorTier >= 2) {
        const zChest = L.halfL * 0.64;
        const sChest = torsoSpec.evalAtZ(zChest);
        const gorgetGeo = makeCurvedPatch(sChest.rx * 1.32, sChest.ry * 0.82, 0.018 * S, 2.2 / S, 0.6 / S, { segX: 8, segY: 4, oval: 0.28 });
        const gorget = markNamedPart(makeMesh('dragon_chest_gorget', gorgetGeo, matArmor));
        gorget.position.set(0, sChest.cy - sChest.ry * 0.18, zChest + 0.085 * S);
        gorget.rotation.x = 0.28;
        bodyPivot.add(gorget);
        gorgetGeo.dispose();

        const coreGeo = makeSmoothBlob(0.036 * S, { wSeg: 8, hSeg: 6, scaleX: 1.0, scaleY: 1.25, scaleZ: 0.55 });
        const chestGem = makeMesh('dragon_chest_gem', coreGeo, matGem);
        chestGem.position.set(0, sChest.cy - sChest.ry * 0.16, zChest + 0.105 * S);
        bodyPivot.add(chestGem);
        coreGeo.dispose();
    }

    // Neck & Draconic Head
    const headSpec = {
        headProfile: 'draconic',
        headLen: L.headLen,
        craniumW: 0.22 * S,
        craniumH: 0.20 * S,
        snoutW: 0.125 * S,
        snoutH: 0.105 * S,
        snoutDrop: 0.022 * S,
        browRidge: 0.032 * S,
        cheekboneFlare: 0.024 * S
    };
    const neckRes = buildCreatureNeck(torsoSpec, bodyPivot, matScale, {
        scale: S, name: 'dragon_neck', zNeck: L.halfL * 0.80,
        neckH: L.neckH, neckFwd: L.neckFwd,
        rBase: 0.165 * S, rMid: 0.132 * S, rTip: 0.098 * S,
        craniumW: headSpec.craniumW, craniumH: headSpec.craniumH, boneCount: 3
    });

    // Dorsal neck feather crest along bones[0..1] via evalNeckAt
    for (let i = 0; i < 4; i++) {
        const u = 0.16 + i * 0.20;
        const info = neckRes.evalNeckAt(u, -0.008 * S);
        const fGeo = makeFeatherGeo((0.22 - i * 0.018) * S, 0.068 * S, 0.011 * S, {
            segL: 5, ringPts: 6, droop: 0.028 * S, style: 'plume_phoenix'
        });
        const maneFeather = makeMesh(`dragon_neck_plume_${i + 1}`, fGeo, i % 2 === 0 ? matFeatherCov : matFeatherTip);
        maneFeather.position.set(...info.localPos);
        maneFeather.rotation.set(0.55, Math.PI, 0);
        info.bone.add(maneFeather);
        fGeo.dispose();
    }

    // Ventral neck throat scutes via evalNeckSurfaceAt(u, Math.PI, offset)
    for (let i = 0; i < 3; i++) {
        const u = 0.18 + i * 0.24;
        const info = neckRes.evalNeckSurfaceAt(u, Math.PI, 0.003 * S);
        const scGeo = makeCurvedPatch(info.radius * 1.35, 0.095 * S, 0.012 * S, 2.4 / S, 0.3 / S, { segX: 6, segY: 3, oval: 0.3 });
        const thScute = makeMesh(`dragon_throat_scute_${i + 1}`, scGeo, matBelly);
        thScute.position.set(...info.localPos);
        thScute.rotation.x = info.rotX;
        info.bone.add(thScute);
        scGeo.dispose();
    }

    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckRes.tipBone, [0, 0, 0], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-30, 35], y: [-50, 50], z: [-22, 22] }
    }));
    const headOffset = makeBoneOffset(headPivot, 'head_pitch_offset', [0.16, 0, 0], [0, 0, 0], { isPreview: false });
    const headMesh = markNamedPart(makeMesh('dragon_head', makeCreatureHeadLoft(headSpec), matScale));
    headOffset.add(headMesh);

    const faceRes = buildCreatureFacialFeatures(headSpec, headMesh, headPivot, {
        skin: matScale, trim: matBelly, horn: matHorn, teeth: matHorn
    }, {
        faceHost: headOffset, archetypeRole: 'draconic', irisColor: pal.iris,
        pupilShape: 'slit', hasArticulatedJaw: true, fangPairs: 2, attachCorrectives: true
    });

    // Swept draconic horns + asymmetric gold band on left horn
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const rootPt = evalCreatureHeadPoint(headSpec, 0.22, sgn * 48, -0.016 * S);
        const hornPts = [
            rootPt,
            [rootPt[0] + sgn * 0.065 * S, rootPt[1] + 0.075 * S, rootPt[2] - 0.11 * S],
            [rootPt[0] + sgn * 0.115 * S, rootPt[1] + 0.135 * S, rootPt[2] - 0.24 * S],
            [rootPt[0] + sgn * 0.135 * S, rootPt[1] + 0.165 * S, rootPt[2] - 0.34 * S]
        ];
        const hornGeo = makeTaperedTube(hornPts, [0.032 * S, 0.024 * S, 0.015 * S, 0.004 * S], 10, 7);
        headOffset.add(markNamedPart(makeMesh(`dragon_horn_${side}`, hornGeo, matHorn)));
        hornGeo.dispose();

        if (side === 'l') {
            const ringGeo = makeLatheProfile([
                [0, -0.014 * S], [0.029 * S, -0.014 * S], [0.032 * S, 0],
                [0.029 * S, 0.014 * S], [0, 0.014 * S]
            ], 12);
            const hornRing = makeMesh('dragon_horn_ring_l', ringGeo, matArmor);
            hornRing.position.set(
                rootPt[0] + 0.065 * S,
                rootPt[1] + 0.075 * S,
                rootPt[2] - 0.11 * S
            );
            hornRing.rotation.set(-0.92, 0, -0.35);
            headOffset.add(hornRing);
            ringGeo.dispose();
        }
    }

    // Crown & cheek feathered crest plumes
    for (const [idx, az, el, lenM, pitch] of [
        [1, 0, 12, 0.24, 0.38],
        [2, 24, 18, 0.20, 0.30],
        [3, -24, 18, 0.20, 0.30],
        [4, 72, -6, 0.17, 0.14],
        [5, -72, -6, 0.17, 0.14]
    ]) {
        const pt = evalCreatureHeadPoint(headSpec, idx <= 3 ? 0.18 : 0.28, az, -0.012 * S);
        const fGeo = makeFeatherGeo(lenM * S, 0.052 * S, 0.009 * S, {
            segL: 5, ringPts: 6, droop: 0.025 * S, side: az >= 0 ? 'l' : 'r', style: 'plume_phoenix'
        });
        const crestPlume = makeMesh(`dragon_head_plume_${idx}`, fGeo, idx === 1 ? matFeatherTip : matFeatherCov);
        crestPlume.position.set(pt[0], pt[1], pt[2]);
        crestPlume.rotation.set(pitch, Math.PI + (az * Math.PI / 180) * 0.45, 0);
        headOffset.add(crestPlume);
        fGeo.dispose();
    }

    // Conformed dragon chamfron + forehead gem (cleared above chamfron crest)
    if (armorTier >= 2) {
        const chamfronGeo = makeConformedHeadArmor(headSpec, {
            tStart: 0.22, tEnd: 0.82, clearance: 0.012 * S,
            spanAngleDeg: 72, thickness: 0.010 * S, crestHeight: 0.012 * S
        });
        headOffset.add(markNamedPart(makeMesh('dragon_chamfron', chamfronGeo, matArmor)));
        chamfronGeo.dispose();
    }
    const browGemPt = evalCreatureHeadPoint(headSpec, 0.36, 0, (armorTier >= 2 ? 0.036 : 0.012) * S);
    const browGemGeo = makeSmoothBlob(0.022 * S, { wSeg: 8, hSeg: 6, scaleX: 0.85, scaleY: 0.7, scaleZ: 1.35 });
    const browGem = makeMesh('dragon_brow_gem', browGemGeo, matGem);
    browGem.position.set(browGemPt[0], browGemPt[1], browGemPt[2]);
    headOffset.add(browGem);
    browGemGeo.dispose();

    // Articulated Feathered Wings (makeBackMountWingChain + buildAvianWingPlumage)
    let wingSpanEst = 0;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const scapulaPos = [sgn * (sWing.rx * 0.80), sWing.cy + sWing.ry * 0.50, L.wingShoulderZ];
        const chain = makeBackMountWingChain(side, bodyPivot, {
            space: 'creature_body',
            wingType: 'avian',
            scale: S,
            scapulaPos,
            humerusLength: L.wingHumLen,
            radiusLength: L.wingRadLen,
            manusLength: L.wingManLen,
            foldAmount: wingFold
        });
        buildAvianWingPlumage(chain, {
            primary: matFeatherPri,
            covert: matFeatherCov,
            tip: matFeatherTip,
            frame: matScale
        }, {
            scale: S,
            style: 'plume_phoenix',
            scapularCount: 4,
            secondaryCount: 6,
            primaryCount: 6
        });

        if (armorTier >= 3) {
            const pGeo = makeCurvedPatch(0.16 * S, 0.12 * S, 0.014 * S, 2.4 / S, 1.2 / S, { segX: 6, segY: 3, oval: 0.35 });
            const wPauldron = makeMesh(`dragon_wing_pauldron_${side}`, pGeo, matArmor);
            wPauldron.position.set(sgn * 0.03 * S, 0.045 * S, 0.01 * S);
            wPauldron.rotation.set(0.35, 0, -sgn * 0.25);
            chain.shoulderHost.add(wPauldron);
            pGeo.dispose();
        }
        if (side === 'l') {
            wingSpanEst = Number((2 * (sWing.rx * 0.80 + (L.wingHumLen + L.wingRadLen + L.wingManLen) * (1 - wingFold * 0.55))).toFixed(4));
        }
    }

    // Static muscular haunch/scapula masses blended onto torso
    bodyPivot.updateMatrixWorld(true);
    const deg = Math.PI / 180;
    let frontLegLen = L.hipY - 0.06 * S;
    let rearLegLen = L.hipY - 0.06 * S;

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
            const haunchGeo = makeSmoothBlob((isFront ? 0.13 : 0.155) * S, {
                wSeg: 10, hSeg: 8, scaleX: 0.72, scaleY: 1.15, scaleZ: 1.25
            });
            const haunchMesh = makeMesh(`dragon_haunch_${prefix}${side}`, haunchGeo, matScale);
            haunchMesh.position.set(sgn * (sLeg.rx * 0.68), originY + 0.05 * S, zPos);
            bodyPivot.add(haunchMesh);
            haunchMesh.updateMatrixWorld(true);
            blendSeamNormals(haunchMesh, haunchMesh.matrixWorld, torsoMesh, torsoMesh.matrixWorld, 0.08 * S);
            haunchGeo.dispose();

            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, matScale, {
                digitigrade: true,
                upperLen: totalDrop * 0.42,
                lowerLen: totalDrop * 0.36,
                tarsusLen: totalDrop * 0.22,
                rTop: (isFront ? 0.105 : 0.12) * S,
                chubbyFlare: 0.18,
                rJoint: 0.070 * S,
                rEnd: 0.054 * S,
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
                primary: matScale, claw: matHorn, trim: matBelly
            }, { scale: S });
            paw.position.set(...leg.footLocalPos);
            paw.rotation.set(...leg.footWorldFlatRot);
            leg.ankleBone.add(paw);

            if (armorTier >= 3) {
                const cuffGeo = makeConformedLimbCuff(leg, {
                    segment: 'lower', yStartFrac: 0.14, yEndFrac: 0.78,
                    clearance: 0.012 * S, flareTop: 0.010 * S, flareBot: 0.006 * S, radialSeg: 10
                });
                const cuff = makeMesh(`dragon_greave_${prefix}${side}`, cuffGeo, matArmor);
                leg.lowerAttachFrame.add(cuff);
                cuffGeo.dispose();
            }
        }
    }

    // Skinned Tail + Staggered 5-Feather Quetzal Tail Fan
    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matScale, {
        scale: S, style: 'terrestrial', name: 'dragon_tail',
        points: [
            [0, 0, 0],
            [0, -0.04 * S, -0.34 * S],
            [0, -0.02 * S, -0.70 * S],
            [0, 0.08 * S, -1.04 * S]
        ],
        radii: [0.115 * S, 0.075 * S, 0.046 * S, 0.024 * S],
        boneCount: 3, bonePrefix: 'tail'
    });
    for (const b of tailRes.bones) {
        registerJoint(b, {
            role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ',
            axes: ['x', 'y'], limitsDeg: { x: [-25, 30], y: [-38, 38] }
        });
    }

    const tailRingGeo = makeLatheProfile([
        [0, -0.016 * S], [0.032 * S, -0.016 * S], [0.036 * S, 0],
        [0.032 * S, 0.016 * S], [0, 0.016 * S]
    ], 12);
    const tailRing = makeMesh('dragon_tail_ring', tailRingGeo, matArmor);
    tailRing.rotation.x = Math.PI * 0.5;
    tailRes.tipBone.add(tailRing);
    tailRingGeo.dispose();

    for (const [idx, yawDeg, yStagger, lenM, wM] of [
        [1, 0, 0.010, 0.34, 0.085],
        [2, 24, 0.002, 0.30, 0.076],
        [3, -24, 0.002, 0.30, 0.076],
        [4, 48, -0.007, 0.25, 0.068],
        [5, -48, -0.007, 0.25, 0.068]
    ]) {
        const fGeo = makeFeatherGeo(lenM * S, wM * S, 0.010 * S, {
            segL: 5, ringPts: 6, droop: 0.02 * S, side: yawDeg >= 0 ? 'l' : 'r', style: 'plume_phoenix'
        });
        const tailPlume = makeMesh(`dragon_tail_fan_${idx}`, fGeo, idx === 1 ? matFeatherTip : matFeatherPri);
        tailPlume.position.set(0, yStagger * S, 0);
        tailPlume.rotation.set(0.06, Math.PI + yawDeg * deg, 0);
        tailRes.tipBone.add(tailPlume);
        fGeo.dispose();
    }

    // Saddle Tack, Asymmetric Expedition Bedroll & Left Satchel with Crest Decal
    if (armorTier >= 1) {
        const padGeo = makeConformedSaddlePad(torsoSpec, L.saddleZ - 0.22 * S, L.saddleZ + 0.20 * S, {
            thickness: 0.022 * S, clearance: 0.008 * S
        });
        bodyPivot.add(markNamedPart(makeMesh('dragon_saddle_pad', padGeo, matLeather)));
        padGeo.dispose();

        const pomPt = torsoSpec.evalSurfaceAt(L.saddleZ + 0.17 * S, 0, 0.020 * S);
        const pomGeo = makeRoundedBox(0.24 * S, 0.085 * S, 0.075 * S, 0.022 * S, 2, 2.4);
        const pommel = makeMesh('dragon_saddle_pommel', pomGeo, matArmor);
        pommel.position.set(pomPt[0], pomPt[1] + 0.022 * S, pomPt[2]);
        pommel.rotation.x = -0.22;
        bodyPivot.add(pommel);
        pomGeo.dispose();

        const cantPt = torsoSpec.evalSurfaceAt(L.saddleZ - 0.19 * S, 0, 0.022 * S);
        const cantGeo = makeRoundedBox(0.26 * S, 0.105 * S, 0.070 * S, 0.024 * S, 2, 2.4);
        const cantle = makeMesh('dragon_saddle_cantle', cantGeo, matLeather);
        cantle.position.set(cantPt[0], cantPt[1] + 0.032 * S, cantPt[2]);
        cantle.rotation.x = 0.28;
        bodyPivot.add(cantle);
        cantGeo.dispose();

        buildSaddleBedroll('dragon_bedroll_r', torsoSpec, {
            cloth: matFeatherTip, strap: matLeather, buckle: matArmor
        }, {
            scale: S, zCenter: L.saddleZ - 0.24 * S, placement: 'flank_longitudinal', side: 'r', parent: bodyPivot
        });

        if (armorTier >= 2) {
            const satFrame = torsoSpec.evalSurfaceFrameAt(L.saddleZ - 0.14 * S, Math.PI * 0.56, 0.030 * S);
            const satGeo = makeRoundedBox(0.085 * S, 0.18 * S, 0.22 * S, 0.024 * S, 2, 2.4);
            const satchel = markNamedPart(makeMesh('dragon_satchel_l', satGeo, matLeather));
            satchel.position.set(...satFrame.pos);
            satchel.rotation.set(...satFrame.rotLongitudinal);
            bodyPivot.add(satchel);
            satGeo.dispose();
            mountSurfaceDecal('dragon_satchel_crest', satchel, matCrestDecal, [0.11 * S, 0.11 * S], {
                face: '+x', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
            });
        }
    }

    // Standard Mount Sockets & Dynamic Swinging Stirrups
    const seatPt = torsoSpec.evalSurfaceAt(L.saddleZ, 0, 0.034 * S);
    addSocket('rider_seat', bodyPivot, seatPt, [0, 0, 0], { accepts: ['character_rider'] });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const stPivot = mountPivotAtLocal(`stirrup_${side}_pivot`, bodyPivot, [
            sgn * (sMid.rx + 0.022 * S), sMid.cy + 0.04 * S, L.saddleZ + 0.05 * S
        ], {
            role: 'stirrup_swing', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-25, 35], z: [-15, 25] }
        });
        if (armorTier >= 1) {
            const strapGeo = makeRoundedBox(0.022 * S, 0.28 * S, 0.036 * S, 0.007 * S, 1, 2.4);
            const strap = makeMesh(`stirrup_strap_${side}`, strapGeo, matLeather);
            strap.position.set(0, -0.14 * S, 0);
            stPivot.add(strap);
            strapGeo.dispose();

            const ironGeo = makeRoundedBox(0.032 * S, 0.085 * S, 0.092 * S, 0.012 * S, 1, 2.6);
            const iron = makeMesh(`stirrup_iron_${side}`, ironGeo, matArmor);
            iron.position.set(0, -0.30 * S, 0);
            stPivot.add(iron);
            ironGeo.dispose();
        }
        addSocket(`stirrup_${side}`, stPivot, [0, -0.34 * S, 0], [0, 0, 0], { accepts: ['character_foot_ik'] });
        addSocket(`bridle_${side}`, headOffset, [sgn * 0.075 * S, -0.025 * S, L.headLen * 0.68], [0, 0, 0], { accepts: ['reins_anchor'] });
    }

    addSocket('head_top', headOffset, [0, 0.13 * S, 0.06 * S], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    const mouthHost = (faceRes && faceRes.jawPivot) ? faceRes.jawPivot : headOffset;
    const mouthPos = (faceRes && faceRes.jawMouthAnchorLocal) ? faceRes.jawMouthAnchorLocal : [0, -0.04 * S, L.headLen * 0.84];
    addSocket('mouth_fx', mouthHost, mouthPos, [0, 0, 0], { accepts: ['vfx_breath'] });
    addSocket('saddlebag_l', bodyPivot, [sMid.rx + 0.04 * S, sMid.cy, L.saddleZ - 0.14 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(torsoMesh, { name: 'col_dragon_body', type: 'capsule', parentNode: bodyPivot, layer: 'creature', axis: 'z' });
    addAutoCollider(headMesh, { name: 'col_dragon_head', type: 'sphere', parentNode: headOffset, layer: 'creature' });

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
            wingSpan: wingSpanEst
        }
    });
}