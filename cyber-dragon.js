// Asset: cyber_dragon | Pack: mecha_kaiju | OpenPoly3D V1.0 Recipe
// Archetype: creature_mount (quadruped_creature) | Winged Cybernetic Dragon Mount
// Features: 3-zone hero torso, draconic articulated jaw, bat_dragon skinned wings, cyber core & asymmetric sensor rig

export const meta = {
    id: 'cyber_dragon',
    name: 'Cyber Dragon',
    pack: 'mecha_kaiju',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rideable_mount', 'equippable_sockets', 'articulated_wings'],
    sceneTags: ['dragon', 'cyber', 'mecha', 'kaiju', 'scifi', 'winged', 'quadruped'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'neon_obsidian', options: ['neon_obsidian', 'titanium_chrome', 'crimson_overdrive'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 1.72, min: 1.48, max: 1.96, step: 0.08 },
        wingFold: { type: 'number', group: 'proportion', default: 0.18, min: 0.0, max: 0.85, step: 0.05 },
        armorTier: { type: 'number', group: 'structure', default: 2, min: 0, max: 3, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Neon Obsidian Wyrm', values: { colorway: 'neon_obsidian', accentColor: '', bodyLength: 1.72, wingFold: 0.18, armorTier: 2, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Stealth Folded Hatchling', values: { colorway: 'neon_obsidian', accentColor: '', bodyLength: 1.48, wingFold: 0.75, armorTier: 0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Apex Titanium Dreadnought', values: { colorway: 'titanium_chrome', accentColor: '', bodyLength: 1.96, wingFold: 0.05, armorTier: 3, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Overclocked Night Wyrm', values: { colorway: 'neon_obsidian', accentColor: '#00E5FF', bodyLength: 1.76, wingFold: 0.25, armorTier: 2, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Crimson Interceptor', values: { colorway: 'crimson_overdrive', accentColor: '#FF9E2C', bodyLength: 1.64, wingFold: 0.55, armorTier: 1, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['cyber_pilot_rider', 'plasma_breath_vfx', 'mecha_hangar_pad', 'cyber_lance_weapon'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeStrutBetween, makeBonePivot, makeBoneOffset, mountPivotAtLocal,
        createCreatureTorsoSpec, makeCreatureHeadLoft, evalCreatureHeadPoint, buildCreatureFacialFeatures,
        buildCreatureNeck, buildCreatureTail, makeConformedHeadArmor, makeConformedSaddlePad, buildSaddleBedroll,
        makeSkinnedLimb, makeConformedLimbCuff, makeSculptedPawOrHoof,
        makeBackMountWingChain, makeSkinnedWingMembrane,
        makeRoundedBox, makeBeveledExtrude, makeCurvedPatch, makeTaperedTube, makeDiamondBlade, makeSmoothBlob, makeLatheProfile,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['neon_obsidian', 'titanium_chrome', 'crimson_overdrive'], 'neon_obsidian');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 1.48, 1.96, 1.72);
    const wingFold = clamp(options.wingFold, 0.0, 0.85, 0.18);
    const armorTier = clampInt(options.armorTier, 0, 3, 2);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, wingFold, armorTier, nightMode, scale: S });

    const PALETTES = {
        neon_obsidian: { armor: '#2A303D', under: '#434C5E', belly: '#7E8A9E', chrome: '#B8C4D0', membrane: '#1D2433', accent: '#00E5FF', eye: '#00E5FF' },
        titanium_chrome: { armor: '#C4CDD8', under: '#525964', belly: '#E2E8F0', chrome: '#D4A24C', membrane: '#2D3A4F', accent: '#2F6FD6', eye: '#FF9E2C' },
        crimson_overdrive: { armor: '#A82A38', under: '#2E333B', belly: '#8C94A0', chrome: '#D4A24C', membrane: '#2B1B22', accent: '#FF9E2C', eye: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.neon_obsidian;
    const accentHex = resolveHex(accentColor, pal.accent);

    const L = strictLayout({
        S,
        len: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.34 * S,
        chestRy: 0.36 * S,
        hipY: 0.96 * S,
        frontZ: bodyLength * 0.30 * S,
        rearZ: -bodyLength * 0.32 * S,
        wingShoulderZ: bodyLength * 0.22 * S,
        saddleZ: -0.04 * S,
        headLen: 0.54 * S,
        neckH: 0.62 * S,
        neckFwd: 0.40 * S,
        humerusLen: 0.52 * S,
        radiusLen: 0.68 * S,
        manusLen: 0.82 * S,
        tailLen: 1.38 * S,
        rThruster: 0.056 * S,
        rCore: 0.092 * S
    });

    const matArmor = makeMat('mat_dragon_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.42, metalness: 0.36, hdrMetalness: 0.72, microKind: 'scales'
    });
    const matUnder = makeMat('mat_dragon_under', 'secondary_trim', {
        color: pal.under, roughness: 0.72, metalness: 0.12, microKind: 'carbon_weave'
    });
    const matBelly = makeMat('mat_dragon_belly', 'organic_skin', {
        color: pal.belly, roughness: 0.50, metalness: 0.18, microKind: 'panel_lines'
    });
    const matChrome = makeMat('mat_dragon_chrome', 'metal_hardware', {
        color: pal.chrome, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, microKind: 'metal'
    });
    const matMembrane = makeMat('mat_dragon_membrane', 'cloth_accent', {
        color: pal.membrane, roughness: 0.62, metalness: 0.08, side: THREE.DoubleSide, microKind: 'carbon_weave'
    });
    const matDark = makeMat('mat_dragon_dark', 'stone_mineral', {
        color: '#252A33', roughness: 0.88, metalness: 0.04, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_dragon_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.15, transparent: true, opacity: 0.52, depthWrite: false
    });
    const matCore = makeMat('mat_dragon_core', 'emissive_core', {
        color: accentHex, roughness: 0.14, metalness: 0.12,
        emissive: accentHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: accentHex, dayEmissiveIntensity: 0.28,
        nightEmissive: accentHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matDecal = makeCanvasDecal('mat_dragon_decal', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'cyber_hex', { bgColor: '#1B202A', primaryColor: pal.chrome, accentColor: accentHex, transparentBg: true });
        ctx.fillStyle = accentHex;
        ctx.font = 'bold 52px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('CD-09', w * 0.5, h * 0.5, w * 0.76);
    }, { size: 256, roughness: 0.34, metalness: 0.20, emissive: accentHex, emissiveIntensity: nightMode ? 0.65 : 0.12, dayEmissive: accentHex, dayEmissiveIntensity: 0.12, nightEmissive: accentHex, nightEmissiveIntensity: 0.65, nightUseAccent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.neon_obsidian;
        const a = rHex(applied.accentColor, p.accent);
        if (matByName.mat_dragon_armor) matByName.mat_dragon_armor.color.set(p.armor);
        if (matByName.mat_dragon_under) matByName.mat_dragon_under.color.set(p.under);
        if (matByName.mat_dragon_belly) matByName.mat_dragon_belly.color.set(p.belly);
        if (matByName.mat_dragon_chrome) matByName.mat_dragon_chrome.color.set(p.chrome);
        if (matByName.mat_dragon_membrane) matByName.mat_dragon_membrane.color.set(p.membrane);
        if (matByName.mat_dragon_core) {
            matByName.mat_dragon_core.color.set(a);
            setDayEmissive(matByName.mat_dragon_core, a, 0.28);
            setNightEmissive(matByName.mat_dragon_core, a, 1.45);
        }
        if (matByName.mat_dragon_decal) {
            setDayEmissive(matByName.mat_dragon_decal, a, 0.12);
            setNightEmissive(matByName.mat_dragon_decal, a, 0.65);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-20, 20], y: [-35, 35], z: [-15, 15] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.80, 0.92, 0.05 * S, {
        proportionMode: 'heroic_steed', dorsalRidge: 0.08, sternalKeel: 0.16, bellyFlat: 0.08,
        muscleProfile: { pectoralBulge: 0.14, ribFluting: 0.06, flankTuck: 0.08, haunchFlare: 0.12 }
    });
    const torsoMesh = markNamedPart(makeMesh('dragon_torso', torsoSpec.makeTorsoGeo({ tubularSeg: 18, radialSeg: 16 }), matArmor));
    bodyPivot.add(torsoMesh);

    const sFront = torsoSpec.evalAtZ(L.frontZ);
    const sMid = torsoSpec.evalAtZ(L.saddleZ);
    const sRear = torsoSpec.evalAtZ(L.rearZ);
    const sWing = torsoSpec.evalAtZ(L.wingShoulderZ);

    // Ventral cyber-scutes along belly
    for (let i = 0; i < 5; i++) {
        const u = -0.68 + i * 0.34;
        const zS = u * L.halfL;
        const sl = torsoSpec.evalAtZ(zS);
        const scute = makeMesh(`dragon_belly_scute_${i}`, makeCurvedPatch(sl.rx * 1.18, 0.20 * S, 0.022 * S, 1.8 / S, 0.25 / S, { segX: 6, segY: 3 }), matBelly);
        scute.position.set(0, sl.botY + 0.010 * S, zS);
        scute.rotation.x = Math.PI * 0.5;
        bodyPivot.add(scute);
    }

    // Chest reactor core (core_pivot)
    const chestPt = torsoSpec.evalSurfaceAt(L.halfL * 0.76, Math.PI * 0.82, -0.014 * S);
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', bodyPivot, [0, chestPt[1], chestPt[2]], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 18, spinAxis: 'z' }
    }));
    const coreBezel = makeMesh('dragon_core_bezel', makeLatheProfile([
        [0, -0.020 * S], [L.rCore * 1.22, -0.020 * S], [L.rCore * 1.28, 0.012 * S], [L.rCore * 0.88, 0.024 * S], [0, 0.016 * S]
    ], 8), matChrome);
    coreBezel.rotation.x = Math.PI * 0.5;
    corePivot.add(coreBezel);
    const coreLens = makeMesh('dragon_core_lens', makeSmoothBlob(L.rCore * 0.78, { wSeg: 10, hSeg: 8, scaleZ: 0.45 }), matCore);
    coreLens.position.set(0, 0, 0.018 * S);
    corePivot.add(coreLens);

    // Shoulder armor housings & decal
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const sf = torsoSpec.evalSurfaceFrameAt(L.frontZ, sgn * 1.12, -0.012 * S);
        const shPlate = makeMesh(`dragon_shoulder_plate_${side}`, makeRoundedBox(0.08 * S, 0.22 * S, 0.26 * S, 0.022 * S, 2, 2.3), matArmor);
        shPlate.position.set(...sf.pos);
        shPlate.rotation.set(0, sgn * 0.14, -sgn * 0.24);
        bodyPivot.add(shPlate);
        if (side === 'l') {
            mountSurfaceDecal('dragon_unit_decal_l', shPlate, matDecal, [0.16 * S, 0.14 * S], { face: '+x', surfaceOffset: 0.0045, conformToSurface: 'auto' });
        }
    }

    // Twin rear cyber-thruster pods (always present for socket consistency; upgraded at tier >= 1)
    for (const [idx, side] of ['l', 'r'].entries()) {
        const sgn = side === 'l' ? 1 : -1;
        const tf = torsoSpec.evalSurfaceFrameAt(L.rearZ * 0.92, sgn * 0.72, -0.014 * S);
        const pod = makeMesh(`dragon_thruster_pod_${side}`, makeRoundedBox(0.11 * S, 0.11 * S, 0.28 * S, 0.024 * S, 2, 2.3), armorTier >= 1 ? matArmor : matUnder);
        pod.position.set(...tf.pos);
        pod.rotation.set(-0.10, -sgn * 0.12, 0);
        bodyPivot.add(pod);
        const nozzle = makeMesh(`dragon_thruster_nozzle_${side}`, makeLatheProfile([
            [0, 0], [L.rThruster * 0.72, 0], [L.rThruster, -0.07 * S], [L.rThruster * 0.85, -0.09 * S], [0, -0.05 * S]
        ], 10), matChrome);
        nozzle.rotation.x = Math.PI * 0.5;
        nozzle.position.set(0, 0, -0.12 * S);
        pod.add(nozzle);
        const glow = makeMesh(`dragon_thruster_glow_${side}`, makeSmoothBlob(L.rThruster * 0.62, { wSeg: 8, hSeg: 6, scaleZ: 0.5 }), matCore);
        glow.position.set(0, 0, -0.17 * S);
        pod.add(glow);
        addSocket(`thruster_fx_${idx + 1}`, pod, [0, 0, -0.21 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });
    }

    // Rear dorsal cyber-fins (strictly clear of rider seat: z < L.saddleZ - 0.18 * S)
    const finPts = [[0, 0], [0.16 * S, 0], [0.06 * S, 0.14 * S], [-0.04 * S, 0.11 * S]];
    const finCount = armorTier >= 3 ? 3 : 2;
    for (let i = 0; i < finCount; i++) {
        const zFin = L.saddleZ - (0.24 + i * 0.16) * S;
        if (zFin < -L.halfL * 0.82) break;
        const sl = torsoSpec.evalAtZ(zFin);
        const fin = makeMesh(`dragon_dorsal_fin_${i}`, makeBeveledExtrude(finPts, 0.024 * S, 0.005 * S, { axis: 'x', bevelSegments: 2 }), i === 0 && armorTier >= 3 ? matCore : matChrome);
        fin.position.set(0, sl.topY - 0.022 * S, zFin);
        bodyPivot.add(fin);
    }

    // Saddle, asymmetric dataroll & asymmetric left-shoulder cyber antenna
    if (armorTier >= 1) {
        bodyPivot.add(markNamedPart(makeMesh('dragon_saddle_pad', makeConformedSaddlePad(torsoSpec, L.saddleZ - 0.20 * S, L.saddleZ + 0.18 * S, { thickness: 0.022 * S, clearance: 0.008 * S }), matUnder)));
        buildSaddleBedroll('dragon_dataroll_r', torsoSpec, { cloth: matUnder, strap: matChrome, buckle: matCore }, {
            scale: S, zCenter: L.saddleZ - 0.22 * S, placement: 'flank_longitudinal', side: 'r', parent: bodyPivot
        });
    }
    if (armorTier >= 2) {
        const af = torsoSpec.evalSurfaceFrameAt(L.frontZ * 0.92, 0.56, -0.016 * S);
        const antBase = makeMesh('dragon_sensor_mast_l', makeRoundedBox(0.055 * S, 0.075 * S, 0.095 * S, 0.012 * S, 1, 2.2), matChrome);
        antBase.position.set(...af.pos);
        antBase.rotation.set(0, 0.15, -0.28);
        bodyPivot.add(antBase);
        const antWhip = makeStrutBetween('dragon_sensor_whip_l', [0, 0.02 * S, -0.01 * S], [0.04 * S, 0.28 * S, -0.14 * S], [0.010 * S, 0.004 * S], matChrome, { parent: antBase, embed: 0.01 * S });
        const antTip = makeMesh('dragon_sensor_tip_l', makeSmoothBlob(0.014 * S, { wSeg: 8, hSeg: 6 }), matCore);
        antTip.position.set(0.04 * S, 0.28 * S, -0.14 * S);
        antBase.add(antTip);
        void antWhip;
    }

    // Neck & Draconic Head
    const headSpec = {
        headProfile: 'draconic', headLen: L.headLen,
        craniumW: 0.26 * S, craniumH: 0.24 * S, snoutW: 0.14 * S, snoutH: 0.13 * S,
        snoutDrop: 0.02 * S, browRidge: 0.03 * S, cheekboneFlare: 0.025 * S
    };
    const neckRes = buildCreatureNeck(torsoSpec, bodyPivot, matArmor, {
        scale: S, name: 'dragon_neck', zNeck: L.halfL * 0.82, neckH: L.neckH, neckFwd: L.neckFwd,
        rBase: 0.18 * S, rMid: 0.145 * S, rTip: 0.105 * S,
        craniumW: headSpec.craniumW, craniumH: headSpec.craniumH, boneCount: 3
    });

    // Neck dorsal cyber-spines & ventral throat scutes
    for (const [idx, u] of [0.24, 0.50, 0.74].entries()) {
        const dInfo = neckRes.evalNeckAt(u, 0.012 * S);
        const nSpine = makeMesh(`dragon_neck_spine_${idx}`, makeBeveledExtrude([[0, 0], [0.11 * S, 0], [0.03 * S, 0.10 * S], [-0.03 * S, 0.07 * S]], 0.020 * S, 0.004 * S, { axis: 'x', bevelSegments: 2 }), idx === 1 ? matCore : matChrome);
        nSpine.position.set(...dInfo.localPos);
        nSpine.rotation.x = -0.32;
        dInfo.bone.add(nSpine);

        if (armorTier >= 1) {
            const vInfo = neckRes.evalNeckSurfaceAt(u, Math.PI, 0.008 * S);
            const tPlate = makeMesh(`dragon_throat_plate_${idx}`, makeRoundedBox(0.15 * S * (1 - u * 0.22), 0.026 * S, 0.11 * S, 0.008 * S, 1, 2.3), matBelly);
            tPlate.position.set(...vInfo.localPos);
            tPlate.rotation.x = vInfo.rotX;
            vInfo.bone.add(tPlate);
        }
    }

    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckRes.tipBone, [0, 0, 0], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-30, 35], y: [-50, 50], z: [-22, 22] }
    }));
    const headOffset = makeBoneOffset(headPivot, 'head_pose_offset', [0.16, 0, 0], [0, 0, 0], { isPreview: false });
    const headMesh = markNamedPart(makeMesh('dragon_head', makeCreatureHeadLoft(headSpec), matArmor));
    headOffset.add(headMesh);

    const faceRes = buildCreatureFacialFeatures(headSpec, headMesh, headPivot, {
        skin: matArmor, primary: matArmor, trim: matUnder, horn: matChrome,
        nostril: matDark, trimDark: matDark, gum: matDark, teeth: matChrome, tongue: matCore
    }, {
        faceHost: headOffset, archetypeRole: 'draconic', irisColor: pal.eye, pupilShape: 'slit',
        hasArticulatedJaw: true, fangPairs: 3, jawOpenRatio: 0.14
    });

    // Swept cyber-horns anchored via evalCreatureHeadPoint
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const hRoot = evalCreatureHeadPoint(headSpec, 0.18, sgn * 48, -0.015 * S);
        const hornPts = [
            hRoot,
            [hRoot[0] + sgn * 0.08 * S, hRoot[1] + 0.09 * S, hRoot[2] - 0.14 * S],
            [hRoot[0] + sgn * 0.14 * S, hRoot[1] + 0.16 * S, hRoot[2] - 0.34 * S],
            [hRoot[0] + sgn * 0.12 * S, hRoot[1] + 0.24 * S, hRoot[2] - 0.50 * S]
        ];
        headOffset.add(makeMesh(`dragon_horn_${side}`, makeTaperedTube(hornPts, [0.040 * S, 0.032 * S, 0.020 * S, 0.006 * S], 10, 8, { profile: 'round', capEnds: true }), matChrome));
        const hCollar = makeMesh(`dragon_horn_ring_${side}`, makeSmoothBlob(0.038 * S, { wSeg: 8, hSeg: 6, scaleY: 0.55 }), matCore);
        hCollar.position.set(hRoot[0] + sgn * 0.03 * S, hRoot[1] + 0.035 * S, hRoot[2] - 0.05 * S);
        headOffset.add(hCollar);
    }

    // Conformed cyber-chamfron & brow optic visor
    if (armorTier >= 2) {
        headOffset.add(makeMesh('dragon_chamfron', makeConformedHeadArmor(headSpec, {
            tStart: 0.16, tEnd: 0.86, spanAngleDeg: 68, thickness: 0.016 * S, clearance: 0.012 * S, crestHeight: 0.026 * S
        }), matChrome));
    }
    const browPt = evalCreatureHeadPoint(headSpec, 0.36, 0, (armorTier >= 2 ? 0.058 : 0.016) * S);
    const browVisor = makeMesh('dragon_brow_optic', makeRoundedBox(0.068 * S, 0.030 * S, 0.044 * S, 0.008 * S, 1, 2.3), matCore);
    browVisor.position.set(...browPt);
    headOffset.add(browVisor);
    const browShield = makeMesh('dragon_brow_glass', makeRoundedBox(0.076 * S, 0.036 * S, 0.050 * S, 0.010 * S, 1, 2.3), matGlass);
    browShield.position.set(browPt[0], browPt[1] + 0.002 * S, browPt[2] + 0.004 * S);
    headOffset.add(browShield);

    // 4 Digitigrade Cyber-Legs (enforcing quadruped +X sign law)
    const deg = Math.PI / 180;
    let frontLegLen = L.hipY - 0.06 * S;
    let rearLegLen = L.hipY - 0.06 * S;
    for (const [prefix, isFront, zPos] of [['f', true, L.frontZ], ['r', false, L.rearZ]]) {
        const restX = isFront ? 10 : -20;
        const lowerX = isFront ? -14 : 40;
        const ankleX = isFront ? -4 : -20;
        const a1 = restX * deg;
        const a2 = (restX + lowerX) * deg;
        const a3 = (restX + lowerX + ankleX) * deg;
        const cosSum = Math.cos(a1) * 0.42 + Math.cos(a2) * 0.36 + Math.cos(a3) * 0.22;
        const sLeg = torsoSpec.evalAtZ(zPos);
        const originY = sLeg.cy - sLeg.ry * 0.22;
        const totalDrop = (L.hipY + originY - 0.06 * S) / Math.max(0.6, cosSum);
        if (isFront) frontLegLen = totalDrop;
        else rearLegLen = totalDrop;

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, matUnder, {
                digitigrade: true,
                upperLen: totalDrop * 0.42, lowerLen: totalDrop * 0.36, tarsusLen: totalDrop * 0.22,
                rTop: 0.125 * S, rJoint: 0.082 * S, rEnd: 0.062 * S,
                chubbyFlare: 0.18, profile: 'anatomical_leg', isLeg: true,
                origin: [sgn * (sLeg.rx * 0.74), originY, zPos],
                restAngleXDeg: restX, lowerBendXDeg: lowerX, ankleBendXDeg: ankleX,
                upperBoneName: `leg_${prefix}${side}_pivot`, lowerBoneName: `shin_${prefix}${side}_pivot`, ankleBoneName: `ankle_${prefix}${side}_pivot`,
                parent: bodyPivot
            });
            registerJoint(leg.upperBone, leg.jointSpecs.upper);
            registerJoint(leg.lowerBone, leg.jointSpecs.lower);
            registerJoint(leg.ankleBone, leg.jointSpecs.ankle);

            const paw = makeSculptedPawOrHoof(`talon_${prefix}${side}`, 'reptile_talon', {
                primary: matArmor, claw: matChrome, pad: matDark
            }, { scale: S * 1.12 });
            paw.position.set(...leg.footLocalPos);
            paw.rotation.set(...leg.footWorldFlatRot);
            leg.ankleBone.add(paw);

            if (armorTier >= 1) {
                const upperCuff = makeMesh(`leg_upper_armor_${prefix}${side}`, makeConformedLimbCuff(leg, {
                    segment: 'upper', yStartFrac: 0.12, yEndFrac: 0.74, clearance: 0.014 * S, flareTop: 0.012 * S, flareBot: 0.008 * S
                }), matArmor);
                leg.upperAttachFrame.add(upperCuff);
            }
            if (armorTier >= 2) {
                const lowerCuff = makeMesh(`leg_lower_armor_${prefix}${side}`, makeConformedLimbCuff(leg, {
                    segment: 'lower', yStartFrac: 0.14, yEndFrac: 0.80, clearance: 0.014 * S, flareTop: 0.010 * S, flareBot: 0.008 * S
                }), matChrome);
                leg.lowerAttachFrame.add(lowerCuff);
            }
        }
    }

    // Articulated Bat-Dragon Cyber Wings
    let wingSpanEst = 0;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const chain = makeBackMountWingChain(side, bodyPivot, {
            space: 'creature_body',
            wingType: 'bat_dragon',
            scale: S,
            scapulaPos: [sgn * (sWing.rx * 0.74), sWing.topY - 0.045 * S, L.wingShoulderZ],
            flankAnchorInHub: [sgn * (sRear.rx * 0.78), sRear.cy, L.rearZ * 0.72],
            humerusLength: L.humerusLen,
            radiusLength: L.radiusLen,
            manusLength: L.manusLen,
            foldAmount: wingFold
        });
        wingSpanEst = Math.max(wingSpanEst, (L.humerusLen + L.radiusLen + L.manusLen) * 1.85 * (1 - wingFold * 0.45));

        makeStrutBetween(`wing_humerus_${side}`, [0, 0, 0], chain.humerusEndLocal, [0.044 * S, 0.034 * S], matChrome, { parent: chain.shoulderHost, embed: 0.015 * S });
        makeStrutBetween(`wing_radius_${side}`, [0, 0, 0], chain.radiusEndLocal, [0.034 * S, 0.026 * S], matChrome, { parent: chain.elbowHost, embed: 0.015 * S });
        makeStrutBetween(`wing_manus_${side}`, [0, 0, 0], chain.manusEndLocal, [0.024 * S, 0.010 * S], matChrome, { parent: chain.wristHost, embed: 0.012 * S });

        const elbowCap = makeMesh(`wing_elbow_cap_${side}`, makeSmoothBlob(0.042 * S, { wSeg: 8, hSeg: 6 }), matArmor);
        chain.elbowHost.add(elbowCap);
        const wristCap = makeMesh(`wing_wrist_cap_${side}`, makeSmoothBlob(0.038 * S, { wSeg: 8, hSeg: 6 }), armorTier >= 2 ? matCore : matArmor);
        chain.wristHost.add(wristCap);

        for (const [fIdx, spar] of chain.fingerSparsInWrist.entries()) {
            if (spar.isLeadingEdge) continue;
            makeStrutBetween(`wing_finger_${side}_${fIdx}`, spar.start, spar.end, [0.016 * S, 0.007 * S], matChrome, { parent: chain.wristHost, embed: 0.008 * S });
        }

        if (armorTier >= 3) {
            makeStrutBetween(`wing_energy_edge_${side}`, [0, 0.022 * S, 0], [chain.manusEndLocal[0], chain.manusEndLocal[1] + 0.014 * S, chain.manusEndLocal[2]], [0.010 * S, 0.005 * S], matCore, { parent: chain.wristHost, embed: 0.006 * S });
        }

        const memRes = makeSkinnedWingMembrane(`wing_membrane_${side}`, chain.fingerCurves, chain.boneChain, matMembrane, {
            parent: bodyPivot, segU: 10, segV: 6, scallopDepth: 0.22, camber: 0.036, billow: 0.022,
            curvesInRootBoneSpace: true, receiveShadow: false
        });
        if (memRes && memRes.mesh) memRes.mesh.receiveShadow = false;
    }

    // Skinned Cyber-Tail with Dorsal Fins & Energy Blade Tip
    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matArmor, {
        scale: S, style: 'terrestrial', name: 'dragon_tail',
        length: L.tailLen, droopY: -0.08 * S,
        rBase: 0.14 * S, rMid: 0.085 * S, rTip: 0.036 * S,
        boneCount: 3, bonePrefix: 'tail'
    });
    for (const [bIdx, b] of tailRes.bones.entries()) {
        registerJoint(b, { role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-25, 30], y: [-40, 40] } });
        if (bIdx < 2) {
            const tFin = makeMesh(`dragon_tail_fin_${bIdx}`, makeBeveledExtrude([[0, 0], [0.12 * S, 0], [0.04 * S, 0.09 * S], [-0.03 * S, 0.06 * S]], 0.018 * S, 0.004 * S, { axis: 'x', bevelSegments: 2 }), matChrome);
            tFin.position.set(0, 0.065 * S * (1 - bIdx * 0.25), -0.10 * S);
            b.add(tFin);
        }
    }
    const tailBlade = makeMesh('dragon_tail_blade', makeDiamondBlade(0.32 * S, 0.055 * S, 0.12 * S, 0.022 * S, 0.55), matChrome);
    tailBlade.rotation.x = -Math.PI * 0.5;
    tailRes.tipBone.add(tailBlade);
    const tailCore = makeMesh('dragon_tail_core', makeDiamondBlade(0.20 * S, 0.022 * S, 0.046 * S, 0.028 * S, 0.55), matCore);
    tailCore.rotation.x = -Math.PI * 0.5;
    tailCore.position.set(0, 0, -0.04 * S);
    tailRes.tipBone.add(tailCore);

    // Mount Sockets & Dynamic Swinging Stirrups
    const seatPt = torsoSpec.evalSurfaceAt(L.saddleZ, 0, 0.034 * S);
    addSocket('rider_seat', bodyPivot, seatPt, [0, 0, 0], { accepts: ['character_rider'] });
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const stPivot = mountPivotAtLocal(`stirrup_${side}_pivot`, bodyPivot, [sgn * (sMid.rx + 0.025 * S), sMid.cy + 0.04 * S, L.saddleZ + 0.05 * S], {
            role: 'stirrup_swing', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-25, 35], z: [-15, 25] }
        });
        const iron = makeMesh(`stirrup_iron_${side}`, makeRoundedBox(0.030 * S, 0.34 * S, 0.08 * S, 0.010 * S, 1, 2.5), matChrome);
        iron.position.set(0, -0.18 * S, 0);
        stPivot.add(iron);
        addSocket(`stirrup_${side}`, stPivot, [0, -0.34 * S, 0], [0, 0, 0], { accepts: ['character_foot_ik'] });
        addSocket(`bridle_${side}`, headOffset, [sgn * 0.08 * S, -0.04 * S, L.headLen * 0.72], [0, 0, 0], { accepts: ['reins_anchor'] });
    }
    addSocket('head_top', headOffset, [0, 0.16 * S, 0.06 * S], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    if (faceRes && faceRes.jawPivot) {
        addSocket('mouth_fx', faceRes.jawPivot, faceRes.jawMouthAnchorLocal || [0, 0.01 * S, L.headLen * 0.64], [0, 0, 0], { accepts: ['vfx_breath'] });
    } else {
        addSocket('mouth_fx', headOffset, [0, -0.05 * S, L.headLen * 0.84], [0, 0, 0], { accepts: ['vfx_breath'] });
    }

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
            legLength: Number(((frontLegLen + rearLegLen) * 0.5).toFixed(4)),
            frontLegLength: Number(frontLegLen.toFixed(4)),
            rearLegLength: Number(rearLegLen.toFixed(4)),
            hipHeight: Number(L.hipY.toFixed(4)),
            axleSpan: Number((L.frontZ - L.rearZ).toFixed(4)),
            saddleStraddleWidth: Number((sMid.rx * 2).toFixed(4)),
            riderPelvisPitchDeg: 0,
            stirrupDropY: Number((0.36 * S).toFixed(4)),
            wingSpan: Number(wingSpanEst.toFixed(4))
        }
    });
}