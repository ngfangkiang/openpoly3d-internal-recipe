// Asset: crystal_backed_pangolin_mount | Pack: mounts_riding | OpenPoly3D V1.0 Recipe
// Archetype: creature_mount (quadruped_mount) | Rig: quadruped_creature
// Shingled armored pangolin steed with faceted dorsal crystal clusters, roll-cage saddle, and swinging stirrups.

export const meta = {
    id: 'crystal_backed_pangolin_mount',
    name: 'Crystal-Backed Pangolin Roll-Mount',
    pack: 'mounts_riding',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.25, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rideable_mount', 'equippable_sockets', 'roll_defense'],
    sceneTags: ['mount', 'pangolin', 'crystal', 'armored', 'fantasy', 'quadruped'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'amethyst_shale', options: ['amethyst_shale', 'emerald_jade', 'amber_basalt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 1.56, min: 1.36, max: 1.74, step: 0.06 },
        crystalScale: { type: 'number', group: 'proportion', default: 1.0, min: 0.7, max: 1.35, step: 0.05 },
        armorTier: { type: 'number', group: 'structure', default: 2, min: 0, max: 3, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Amethyst Roll-Mount',
            values: { colorway: 'amethyst_shale', accentColor: '', bodyLength: 1.56, crystalScale: 1.0, armorTier: 2, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Wild Shale Pangolin',
            values: { colorway: 'amethyst_shale', accentColor: '', bodyLength: 1.36, crystalScale: 0.75, armorTier: 0, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Citadel Geode Behemoth',
            values: { colorway: 'amber_basalt', accentColor: '', bodyLength: 1.74, crystalScale: 1.3, armorTier: 3, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Luminous Cavern Runner',
            values: { colorway: 'emerald_jade', accentColor: '#00E5FF', bodyLength: 1.58, crystalScale: 1.15, armorTier: 2, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Scout Saddle Pangolin',
            values: { colorway: 'emerald_jade', accentColor: '#FF9E2C', bodyLength: 1.62, crystalScale: 0.9, armorTier: 1, nightMode: false, scale: 1.02 }
        }
    },
    relatedAssets: ['cavern_scout_rider', 'crystal_mining_lance', 'geode_saddle_pack', 'subterranean_stable_post'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset, mountPivotAtLocal,
        createCreatureTorsoSpec, makeCreatureHeadLoft, evalCreatureHeadPoint, buildCreatureFacialFeatures,
        buildCreatureNeck, buildCreatureTail,
        makeConformedHeadArmor, makeConformedSaddlePad, makeConformedLimbCuff, buildSaddleBedroll,
        makeSkinnedLimb, makeSculptedPawOrHoof, blendSeamNormals,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeCurvedPatch, makeTaperedTube, makeSmoothBlob,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['amethyst_shale', 'emerald_jade', 'amber_basalt'], 'amethyst_shale');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 1.36, 1.74, 1.56);
    const crystalScale = clamp(options.crystalScale, 0.7, 1.35, 1.0);
    const armorTier = clampInt(options.armorTier, 0, 3, 2);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, crystalScale, armorTier, nightMode, scale: S });

    const PALETTES = {
        amethyst_shale: {
            scale: '#5B5668', scaleDark: '#3E394A', hide: '#C7B096', belly: '#DFCCB3',
            crystal: '#8E52D9', crystalCore: '#C77DFF', leather: '#5A3A22', cloth: '#7A3548',
            brass: '#D4A24C', claw: '#2D2833', iris: '#FF9E2C'
        },
        emerald_jade: {
            scale: '#465D56', scaleDark: '#2E403B', hide: '#C8B99D', belly: '#E2D7BE',
            crystal: '#27B882', crystalCore: '#4FFFB0', leather: '#4D331E', cloth: '#2B5B6C',
            brass: '#CFA049', claw: '#252E2B', iris: '#FFD166'
        },
        amber_basalt: {
            scale: '#4D4846', scaleDark: '#312D2B', hide: '#BFA388', belly: '#DBC5AA',
            crystal: '#D97B29', crystalCore: '#FFB74D', leather: '#52321C', cloth: '#8C3B2B',
            brass: '#DDA94B', claw: '#292422', iris: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.amethyst_shale;
    const coreHex = resolveHex(accentColor, pal.crystalCore);
    const crystalHex = resolveHex(accentColor, pal.crystal);

    const L = strictLayout({
        S,
        len: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.36 * S,
        chestRy: 0.35 * S,
        hipY: 0.76 * S,
        frontZ: bodyLength * 0.30 * S,
        rearZ: -bodyLength * 0.30 * S,
        saddleZ: 0.04 * S,
        headLen: 0.44 * S,
        neckH: 0.24 * S,
        neckFwd: 0.32 * S,
        cScale: crystalScale * S
    });

    const matScale = makeMat('mat_pangolin_scale', 'primary_surface', {
        color: pal.scale, roughness: 0.54, metalness: 0.08, microKind: 'scales'
    });
    const matScaleDark = makeMat('mat_pangolin_scale_dark', 'secondary_trim', {
        color: pal.scaleDark, roughness: 0.62, metalness: 0.06, microKind: 'scales'
    });
    const matHide = makeMat('mat_pangolin_hide', 'organic_skin', {
        color: pal.hide, roughness: 0.50, metalness: 0.02, microKind: 'hide_wrinkle'
    });
    const matBelly = makeMat('mat_pangolin_belly', 'organic_skin', {
        color: pal.belly, roughness: 0.52, metalness: 0.02, microKind: 'hide_wrinkle'
    });
    const matCrystal = makeMat('mat_pangolin_crystal', 'stone_mineral', {
        color: crystalHex, roughness: 0.16, metalness: 0.16, clearcoat: 0.45, clearcoatRoughness: 0.14,
        emissive: crystalHex, emissiveIntensity: nightMode ? 0.36 : 0.08,
        dayEmissive: crystalHex, dayEmissiveIntensity: 0.08,
        nightEmissive: crystalHex, nightEmissiveIntensity: 0.36, nightUseAccent: true
    });
    const matCrystalCore = makeMat('mat_pangolin_crystal_core', 'emissive_core', {
        color: coreHex, roughness: 0.10, metalness: 0.12,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.40 : 0.24,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.24,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.40, nightUseAccent: true
    });
    const matLeather = makeMat('mat_pangolin_leather', 'wood_natural', {
        color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather'
    });
    const matCloth = makeMat('mat_pangolin_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matBrass = makeMat('mat_pangolin_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matClaw = makeMat('mat_pangolin_claw', 'secondary_trim', {
        color: pal.claw, roughness: 0.36, metalness: 0.08, microKind: 'horn_bone'
    });

    const bagDecalMat = makeCanvasDecal('mat_pangolin_bag_emblem', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#E8C46A';
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#3B2314';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.36, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#E8C46A';
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.18);
        ctx.lineTo(w * 0.68, h * 0.48);
        ctx.lineTo(w * 0.5, h * 0.76);
        ctx.lineTo(w * 0.32, h * 0.48);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#FFF3D1';
        ctx.font = 'bold 26px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('DELVE', w * 0.5, h * 0.86, w * 0.62);
    }, { size: 256, clipCircle: true, roughness: 0.58, metalness: 0.18 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.amethyst_shale;
        const cHex = rHex(applied.accentColor, p.crystal);
        const eHex = rHex(applied.accentColor, p.crystalCore);
        if (matByName.mat_pangolin_scale) matByName.mat_pangolin_scale.color.set(p.scale);
        if (matByName.mat_pangolin_scale_dark) matByName.mat_pangolin_scale_dark.color.set(p.scaleDark);
        if (matByName.mat_pangolin_hide) matByName.mat_pangolin_hide.color.set(p.hide);
        if (matByName.mat_pangolin_belly) matByName.mat_pangolin_belly.color.set(p.belly);
        if (matByName.mat_pangolin_leather) matByName.mat_pangolin_leather.color.set(p.leather);
        if (matByName.mat_pangolin_cloth) matByName.mat_pangolin_cloth.color.set(p.cloth);
        if (matByName.mat_pangolin_brass) matByName.mat_pangolin_brass.color.set(p.brass);
        if (matByName.mat_pangolin_claw) matByName.mat_pangolin_claw.color.set(p.claw);
        if (matByName.mat_pangolin_crystal) {
            matByName.mat_pangolin_crystal.color.set(cHex);
            setDayEmissive(matByName.mat_pangolin_crystal, cHex, 0.08);
            setNightEmissive(matByName.mat_pangolin_crystal, cHex, 0.36);
        }
        if (matByName.mat_pangolin_crystal_core) {
            matByName.mat_pangolin_crystal_core.color.set(eHex);
            setDayEmissive(matByName.mat_pangolin_crystal_core, eHex, 0.24);
            setNightEmissive(matByName.mat_pangolin_crystal_core, eHex, 1.40);
        }
    });

    const buildCrystalSpireGeo = (rBase, height) => {
        const raw = makeLatheProfile([
            [0, 0],
            [rBase * 0.92, 0.01 * S],
            [rBase, height * 0.22],
            [rBase * 0.84, height * 0.72],
            [0, height]
        ], 6);
        const faceted = makeFaceted(raw);
        return bakeConvexEdgeHighlight(faceted, 0.20, 0.35);
    };

    const buildScaleTileGeo = (w, d, thick) => makeBeveledExtrude([
        [0, -d * 0.56],
        [w * 0.50, -d * 0.08],
        [w * 0.38, d * 0.44],
        [0, d * 0.52],
        [-w * 0.38, d * 0.44],
        [-w * 0.50, -d * 0.08]
    ], thick, thick * 0.26, { axis: 'y', bevelSegments: 1, cornerRadius: w * 0.08 });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-22, 22], y: [-35, 35], z: [-16, 16] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.96, 1.06, 0.08 * S, {
        proportionMode: 'chibi_steed',
        dorsalRidge: 0.08,
        sternalKeel: 0.06,
        bellyFlat: 0.22,
        muscleProfile: { pectoralBulge: 0.14, ribFluting: 0.06, flankTuck: 0.08, haunchFlare: 0.16 }
    });
    const torsoMesh = markNamedPart(makeMesh('pangolin_torso', torsoSpec.makeTorsoGeo(), matScale));
    bodyPivot.add(torsoMesh);

    const sFront = torsoSpec.evalAtZ(L.frontZ);
    const sMid = torsoSpec.evalAtZ(L.saddleZ);
    const sRear = torsoSpec.evalAtZ(L.rearZ);

    // Ventral warm hide scutes (3-zone countershading)
    for (let i = 0; i < 5; i++) {
        const zScute = -L.halfL * 0.62 + (i / 4) * (L.halfL * 1.24);
        const sl = torsoSpec.evalAtZ(zScute);
        const scuteGeo = makeCurvedPatch(sl.rx * 1.18, 0.22 * S, 0.018 * S, 1.85, 0.25, { segX: 6, segY: 3, oval: 0.35 });
        const scute = makeMesh(`belly_scute_${i}`, scuteGeo, matBelly);
        scute.position.set(0, sl.botY + 0.012 * S, zScute);
        scute.rotation.x = Math.PI * 0.5;
        bodyPivot.add(scute);
    }

    // Static muscular shoulder & haunch transition caps blended to torso
    for (const [tag, zAnchor, rxMul, ryMul] of [['shoulder', L.frontZ, 0.34, 0.38], ['haunch', L.rearZ, 0.38, 0.42]]) {
        const sl = torsoSpec.evalAtZ(zAnchor);
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const capGeo = makeSmoothBlob(0.18 * S, {
                wSeg: 10, hSeg: 8, amp: 0.06, freq: 2.2,
                scaleX: rxMul / 0.36, scaleY: ryMul / 0.36, scaleZ: 1.15, seed: sgn > 0 ? 17 : 29
            });
            const cap = makeMesh(`${tag}_cap_${side}`, capGeo, matScaleDark);
            cap.position.set(sgn * (sl.rx * 0.72), sl.cy - sl.ry * 0.14, zAnchor);
            bodyPivot.add(cap);
            blendSeamNormals(cap, null, torsoMesh, null, 0.08 * S);
        }
    }

    // Shingled dorsal & flank pangolin armor scales (respecting |z - L.saddleZ| > 0.16*S on dorsal arc)
    const scaleTileMainGeo = buildScaleTileGeo(0.22 * S, 0.24 * S, 0.024 * S);
    const scaleTileFlankGeo = buildScaleTileGeo(0.18 * S, 0.21 * S, 0.020 * S);
    const scaleRows = [
        { z: L.halfL * 0.66, angs: [0, -0.52, 0.52, -1.04, 1.04], big: true },
        { z: L.halfL * 0.46, angs: [0, -0.48, 0.48, -0.96, 0.96], big: true },
        { z: L.saddleZ + 0.04 * S, angs: [-1.18, 1.18], big: false },
        { z: L.saddleZ - 0.12 * S, angs: [-1.15, 1.15], big: false },
        { z: -L.halfL * 0.38, angs: [0, -0.48, 0.48, -0.98, 0.98], big: true },
        { z: -L.halfL * 0.58, angs: [-0.28, 0.28, -0.82, 0.82], big: true },
        { z: -L.halfL * 0.76, angs: [0, -0.55, 0.55], big: false }
    ];
    let scaleIdx = 0;
    for (const row of scaleRows) {
        const zClamped = clamp(row.z, -L.halfL * 0.82, L.halfL * 0.82, 0);
        for (const ang of row.angs) {
            if (Math.abs(zClamped - L.saddleZ) <= 0.16 * S && Math.abs(ang) < 0.95) continue;
            const frame = torsoSpec.evalSurfaceFrameAt(zClamped, ang, -0.008 * S);
            const tile = makeMesh(
                `pangolin_scale_${scaleIdx++}`,
                row.big ? scaleTileMainGeo : scaleTileFlankGeo,
                (scaleIdx % 3 === 0) ? matScaleDark : matScale
            );
            tile.position.set(...frame.pos);
            tile.rotation.set(
                frame.rotLongitudinal[0] - 0.14 + (rand() - 0.5) * 0.04,
                frame.rotLongitudinal[1],
                frame.rotLongitudinal[2]
            );
            bodyPivot.add(tile);
        }
    }

    // Faceted crystal clusters (shoulders + rear croup dome, strictly outside seat clearance)
    const crystalClusters = [
        // Forward shoulder crest cluster (z > L.saddleZ + 0.24*S)
        { z: L.halfL * 0.56, ang: 0.0, r: 0.056, h: 0.24, tiltX: -0.28, tiltZ: 0.04, core: true },
        { z: L.halfL * 0.52, ang: 0.36, r: 0.046, h: 0.19, tiltX: -0.22, tiltZ: -0.26, core: false },
        { z: L.halfL * 0.50, ang: -0.38, r: 0.044, h: 0.17, tiltX: -0.24, tiltZ: 0.28, core: false },
        { z: L.halfL * 0.68, ang: 0.18, r: 0.036, h: 0.14, tiltX: -0.18, tiltZ: -0.16, core: false },
        { z: L.halfL * 0.68, ang: -0.20, r: 0.034, h: 0.13, tiltX: -0.16, tiltZ: 0.18, core: false },
        // Rear croup & haunch geode crown (z < L.saddleZ - 0.22*S)
        { z: -L.halfL * 0.36, ang: 0.0, r: 0.068, h: 0.30, tiltX: -0.34, tiltZ: -0.05, core: true },
        { z: -L.halfL * 0.42, ang: 0.38, r: 0.058, h: 0.25, tiltX: -0.32, tiltZ: -0.34, core: false },
        { z: -L.halfL * 0.42, ang: -0.36, r: 0.054, h: 0.23, tiltX: -0.30, tiltZ: 0.32, core: false },
        { z: -L.halfL * 0.56, ang: 0.14, r: 0.056, h: 0.24, tiltX: -0.42, tiltZ: -0.14, core: true },
        { z: -L.halfL * 0.58, ang: -0.22, r: 0.050, h: 0.20, tiltX: -0.44, tiltZ: 0.22, core: false },
        { z: -L.halfL * 0.54, ang: 0.68, r: 0.044, h: 0.18, tiltX: -0.28, tiltZ: -0.58, core: false },
        { z: -L.halfL * 0.54, ang: -0.68, r: 0.044, h: 0.18, tiltX: -0.28, tiltZ: 0.58, core: false },
        { z: -L.halfL * 0.72, ang: 0.0, r: 0.046, h: 0.19, tiltX: -0.50, tiltZ: 0.04, core: false }
    ];
    if (armorTier >= 3) {
        crystalClusters.push(
            { z: -L.halfL * 0.46, ang: 0.92, r: 0.042, h: 0.17, tiltX: -0.24, tiltZ: -0.76, core: false },
            { z: -L.halfL * 0.46, ang: -0.92, r: 0.042, h: 0.17, tiltX: -0.24, tiltZ: 0.76, core: false },
            { z: L.halfL * 0.44, ang: 0.72, r: 0.038, h: 0.15, tiltX: -0.18, tiltZ: -0.62, core: false },
            { z: L.halfL * 0.44, ang: -0.72, r: 0.038, h: 0.15, tiltX: -0.18, tiltZ: 0.62, core: false }
        );
    }
    for (let i = 0; i < crystalClusters.length; i++) {
        const c = crystalClusters[i];
        const zPos = clamp(c.z, -L.halfL * 0.80, L.halfL * 0.78, 0);
        const frame = torsoSpec.evalSurfaceFrameAt(zPos, c.ang, -0.022 * S);
        const spireGeo = buildCrystalSpireGeo(c.r * L.cScale, c.h * L.cScale);
        const spire = makeMesh(`dorsal_crystal_${i}`, spireGeo, c.core ? matCrystalCore : matCrystal);
        spire.position.set(...frame.pos);
        spire.rotation.set(c.tiltX, (rand() - 0.5) * 0.35, c.tiltZ);
        bodyPivot.add(spire);
    }

    // Neck & Tapered Pangolin Head
    const headSpec = {
        headProfile: 'draconic',
        headLen: L.headLen,
        craniumW: 0.22 * S,
        craniumH: 0.20 * S,
        snoutW: 0.085 * S,
        snoutH: 0.085 * S,
        snoutDrop: 0.052 * S,
        browRidge: 0.12
    };
    const neckRes = buildCreatureNeck(torsoSpec, bodyPivot, matHide, {
        scale: S, name: 'pangolin_neck', zNeck: L.halfL * 0.80,
        neckH: L.neckH, neckFwd: L.neckFwd,
        rBase: 0.18 * S, rMid: 0.145 * S, rTip: 0.11 * S,
        craniumW: headSpec.craniumW, craniumH: headSpec.craniumH, boneCount: 3
    });

    // Dorsal neck scales & ventral throat plates (strictly on bones[0..1])
    for (const [idx, u] of [0.22, 0.52, 0.78].entries()) {
        const dInfo = neckRes.evalNeckAt(u, -0.008 * S);
        const nScale = makeMesh(`neck_dorsal_scale_${idx}`, scaleTileFlankGeo, matScale);
        nScale.position.set(...dInfo.localPos);
        nScale.rotation.x = -0.22;
        dInfo.bone.add(nScale);

        const vInfo = neckRes.evalNeckSurfaceAt(u, Math.PI, -0.006 * S);
        const vGeo = makeRoundedBox(0.11 * S, 0.022 * S, 0.09 * S, 0.008 * S, 1, 2.3);
        const vPlate = makeMesh(`neck_ventral_plate_${idx}`, vGeo, matBelly);
        vPlate.position.set(...vInfo.localPos);
        vPlate.rotation.x = vInfo.rotX;
        vInfo.bone.add(vPlate);
    }

    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckRes.tipBone, [0, 0, 0], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-28, 34], y: [-42, 42], z: [-18, 18] }
    }));
    const headOffset = makeBoneOffset(headPivot, 'head_pitch_offset', [0.30, 0, 0], [0, 0, 0], { isPreview: false });
    const headMesh = markNamedPart(makeMesh('pangolin_head', makeCreatureHeadLoft(headSpec), matHide));
    headOffset.add(headMesh);

    const facial = buildCreatureFacialFeatures(headSpec, headMesh, headPivot, {
        skin: matHide, trim: matScaleDark, horn: matClaw, nostril: matScaleDark
    }, {
        faceHost: headOffset, archetypeRole: 'draconic',
        pupilShape: 'round', irisColor: pal.iris,
        hasArticulatedJaw: true, fangPairs: 0, jawOpenRatio: 0.08
    });

    // Small rounded pangolin ears on headOffset
    const earGeo = makeRoundedBox(0.028 * S, 0.068 * S, 0.056 * S, 0.012 * S, 1, 2.4);
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earPt = evalCreatureHeadPoint(headSpec, 0.18, sgn * 72, -0.004 * S);
        const earPivot = mountPivotAtLocal(`ear_${side}_pivot`, headOffset, earPt, {
            role: 'ear_twitch', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-15, 20], z: [-20, 20] }
        });
        const earMesh = makeMesh(`pangolin_ear_${side}`, earGeo, matScaleDark);
        earMesh.position.set(sgn * 0.014 * S, 0.012 * S, -0.010 * S);
        earMesh.rotation.set(-0.22, sgn * 0.25, -sgn * 0.35);
        earPivot.add(earMesh);
    }

    // Crown scales + Chamfron armor + Forehead crystal gem
    if (armorTier >= 2) {
        const chamfronGeo = makeConformedHeadArmor(headSpec, {
            tStart: 0.14, tEnd: 0.84, clearance: 0.012 * S, thickness: 0.014 * S, spanAngleDeg: 72, crestHeight: 0.012 * S
        });
        headOffset.add(markNamedPart(makeMesh('pangolin_chamfron', chamfronGeo, matBrass)));
    } else {
        for (const [idx, u] of [0.16, 0.38].entries()) {
            const cPt = evalCreatureHeadPoint(headSpec, u, 0, -0.004 * S);
            const cTile = makeMesh(`head_crown_scale_${idx}`, scaleTileFlankGeo, matScale);
            cTile.scale.setScalar(0.68);
            cTile.position.set(...cPt);
            cTile.rotation.x = -0.18;
            headOffset.add(cTile);
        }
    }
    const browGemPt = evalCreatureHeadPoint(headSpec, 0.30, 0, armorTier >= 2 ? 0.036 * S : 0.012 * S);
    const browSpire = makeMesh('head_brow_crystal', buildCrystalSpireGeo(0.024 * L.cScale, 0.075 * L.cScale), matCrystalCore);
    browSpire.position.set(...browGemPt);
    browSpire.rotation.x = -0.55;
    headOffset.add(browSpire);

    // Quadruped digging legs (+X rotation sign law)
    const deg = Math.PI / 180;
    let frontLegLen = 0;
    let rearLegLen = 0;
    for (const [prefix, isFront, zPos] of [['f', true, L.frontZ], ['r', false, L.rearZ]]) {
        const restX = isFront ? 11 : -18;
        const lowerX = isFront ? -15 : 38;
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
            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, matHide, {
                digitigrade: true,
                upperLen: totalDrop * 0.42,
                lowerLen: totalDrop * 0.36,
                tarsusLen: totalDrop * 0.22,
                rTop: (isFront ? 0.125 : 0.135) * S,
                rJoint: 0.085 * S,
                rEnd: 0.068 * S,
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
                primary: matScaleDark, skin: matHide, claw: matClaw
            }, { scale: S * 1.15 });
            paw.position.set(...leg.footLocalPos);
            paw.rotation.set(...leg.footWorldFlatRot);
            leg.ankleBone.add(paw);

            if (armorTier >= 2) {
                const cuffGeo = makeConformedLimbCuff(leg, {
                    segment: 'lower', yStartFrac: 0.16, yEndFrac: 0.72,
                    clearance: 0.014 * S, flareTop: 0.012 * S, flareBot: 0.008 * S
                });
                const cuff = makeMesh(`leg_greave_${prefix}${side}`, cuffGeo, matBrass);
                leg.lowerAttachFrame.add(cuff);
            }
        }
    }

    // Heavy armored pangolin tail
    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matScale, {
        scale: S, style: 'terrestrial', name: 'pangolin_tail',
        length: 0.94 * S, droopY: -0.14 * S,
        rBase: 0.19 * S, rMid: 0.13 * S, rTip: 0.048 * S,
        boneCount: 3, bonePrefix: 'tail'
    });
    for (const [idx, b] of tailRes.bones.entries()) {
        registerJoint(b, {
            role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'],
            limitsDeg: { x: [-22, 26], y: [-32, 32] }
        });
        if (idx < 2) {
            const tScale = makeMesh(`tail_dorsal_scale_${idx}`, scaleTileFlankGeo, matScaleDark);
            tScale.scale.setScalar(idx === 0 ? 0.92 : 0.72);
            tScale.position.set(0, (idx === 0 ? 0.135 : 0.095) * S, -0.06 * S);
            tScale.rotation.x = -0.22;
            b.add(tScale);

            const tSpire = makeMesh(`tail_crystal_${idx}`, buildCrystalSpireGeo((idx === 0 ? 0.036 : 0.028) * L.cScale, (idx === 0 ? 0.14 : 0.10) * L.cScale), matCrystal);
            tSpire.position.set(0, (idx === 0 ? 0.125 : 0.088) * S, -0.14 * S);
            tSpire.rotation.x = -0.58;
            b.add(tSpire);
        }
    }
    if (armorTier >= 3) {
        const clubBand = makeMesh('tail_armor_band', makeRoundedBox(0.11 * S, 0.11 * S, 0.09 * S, 0.03 * S, 1, 2.4), matBrass);
        clubBand.position.set(0, 0, 0);
        tailRes.tipBone.add(clubBand);
        const clubSpire = makeMesh('tail_tip_crystal', buildCrystalSpireGeo(0.038 * L.cScale, 0.16 * L.cScale), matCrystalCore);
        clubSpire.position.set(0, 0.015 * S, -0.03 * S);
        clubSpire.rotation.x = -Math.PI * 0.48;
        tailRes.tipBone.add(clubSpire);
    }

    // Saddle, Girth, Roll-Cage & Hero Asymmetric Accents
    const girthGeo = makeConformedSaddlePad(torsoSpec, L.saddleZ - 0.08 * S, L.saddleZ + 0.08 * S, {
        thickness: 0.016 * S, clearance: 0.008 * S, spanAngleDeg: 148
    });
    bodyPivot.add(makeMesh('pangolin_girth_band', girthGeo, matLeather));

    if (armorTier >= 1) {
        const padGeo = makeConformedSaddlePad(torsoSpec, L.saddleZ - 0.22 * S, L.saddleZ + 0.22 * S, {
            thickness: 0.024 * S, clearance: 0.014 * S, spanAngleDeg: 116
        });
        bodyPivot.add(markNamedPart(makeMesh('pangolin_saddle_pad', padGeo, matCloth)));

        const pommelPt = torsoSpec.evalSurfaceAt(L.saddleZ + 0.18 * S, 0, 0.030 * S);
        const pommel = makeMesh('saddle_pommel', makeRoundedBox(0.24 * S, 0.09 * S, 0.085 * S, 0.025 * S, 1, 2.4), matLeather);
        pommel.position.set(...pommelPt);
        pommel.rotation.x = -0.18;
        bodyPivot.add(pommel);

        const pommelCap = makeMesh('saddle_pommel_brass', makeRoundedBox(0.08 * S, 0.04 * S, 0.05 * S, 0.012 * S, 1, 2.4), matBrass);
        pommelCap.position.set(pommelPt[0], pommelPt[1] + 0.048 * S, pommelPt[2] + 0.008 * S);
        bodyPivot.add(pommelCap);

        const cantlePt = torsoSpec.evalSurfaceAt(L.saddleZ - 0.19 * S, 0, 0.038 * S);
        const cantle = makeMesh('saddle_cantle', makeRoundedBox(0.30 * S, 0.11 * S, 0.085 * S, 0.028 * S, 1, 2.4), matLeather);
        cantle.position.set(...cantlePt);
        cantle.rotation.x = 0.24;
        bodyPivot.add(cantle);

        // Hero Asymmetric Accent 1: Right-flank expedition bedroll
        buildSaddleBedroll('pangolin_bedroll_r', torsoSpec, { cloth: matCloth, strap: matLeather, buckle: matBrass }, {
            scale: S, zCenter: L.saddleZ - 0.22 * S, placement: 'flank_longitudinal', side: 'r', parent: bodyPivot
        });

        // Hero Asymmetric Accent 2: Left-flank heavy leather miner's saddlebag with emblem decal
        const bagFrame = torsoSpec.evalSurfaceFrameAt(L.saddleZ - 0.18 * S, 1.10, 0.042 * S);
        const bagHost = makeMesh('saddlebag_left_body', makeRoundedBox(0.11 * S, 0.20 * S, 0.24 * S, 0.024 * S, 1, 2.3), matLeather);
        bagHost.position.set(...bagFrame.pos);
        bagHost.rotation.set(bagFrame.rotLongitudinal[0], bagFrame.rotLongitudinal[1], bagFrame.rotLongitudinal[2] - 0.12);
        bodyPivot.add(bagHost);
        const bagFlap = makeMesh('saddlebag_left_clasp', makeRoundedBox(0.032 * S, 0.048 * S, 0.044 * S, 0.008 * S, 1, 2.4), matBrass);
        bagFlap.position.set(0.052 * S, 0.025 * S, 0);
        bagHost.add(bagFlap);
        mountSurfaceDecal('saddlebag_left_emblem', bagHost, bagDecalMat, [0.13 * S, 0.13 * S], {
            face: '+x', shape: 'circle', surfaceOffset: 0.005 * S
        });
    }

    if (armorTier >= 3) {
        // Rear protective brass roll-bar arch behind cantle + asymmetric right-side crystal lantern
        const zArch = L.saddleZ - 0.24 * S;
        const archPts = [];
        for (let i = 0; i <= 8; i++) {
            const ang = -1.12 + (i / 8) * 2.24;
            const p = torsoSpec.evalSurfaceAt(zArch, ang, 0.14 * S + Math.cos(ang) * 0.09 * S);
            archPts.push(p);
        }
        const archMesh = makeMesh('saddle_roll_arch', makeTaperedTube(archPts, 0.022 * S, 14, 8), matBrass);
        bodyPivot.add(archMesh);

        const lanternAnchor = torsoSpec.evalSurfaceAt(zArch, -0.78, 0.18 * S);
        const lanternFrame = makeMesh('roll_arch_lantern_frame', makeRoundedBox(0.08 * S, 0.11 * S, 0.08 * S, 0.016 * S, 1, 2.3), matBrass);
        lanternFrame.position.set(lanternAnchor[0] - 0.03 * S, lanternAnchor[1] - 0.02 * S, lanternAnchor[2]);
        bodyPivot.add(lanternFrame);
        const lanternCore = makeMesh('roll_arch_lantern_core', buildCrystalSpireGeo(0.028 * S, 0.075 * S), matCrystalCore);
        lanternCore.position.set(0, -0.035 * S, 0);
        lanternFrame.add(lanternCore);
    }

    // Mandatory Sockets & Swinging Stirrups
    const seatPt = torsoSpec.evalSurfaceAt(L.saddleZ, 0, 0.040 * S);
    addSocket('rider_seat', bodyPivot, seatPt, [0, 0, 0], { accepts: ['character_rider'] });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const stPivot = mountPivotAtLocal(`stirrup_${side}_pivot`, bodyPivot, [sgn * (sMid.rx + 0.028 * S), sMid.cy + 0.04 * S, L.saddleZ + 0.05 * S], {
            role: 'stirrup_swing', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-25, 35], z: [-15, 25] }
        });
        const strap = makeMesh(`stirrup_strap_${side}`, makeRoundedBox(0.018 * S, 0.24 * S, 0.038 * S, 0.005 * S, 1, 2.3), matLeather);
        strap.position.set(0, -0.12 * S, 0);
        stPivot.add(strap);
        const tread = makeMesh(`stirrup_iron_${side}`, makeRoundedBox(0.042 * S, 0.095 * S, 0.092 * S, 0.016 * S, 1, 2.5), matBrass);
        tread.position.set(0, -0.26 * S, 0);
        stPivot.add(tread);
        addSocket(`stirrup_${side}`, stPivot, [0, -0.29 * S, 0], [0, 0, 0], { accepts: ['character_foot_ik'] });

        const bridlePt = evalCreatureHeadPoint(headSpec, 0.72, sgn * 84, 0.012 * S);
        addSocket(`bridle_${side}`, headOffset, bridlePt, [0, 0, 0], { accepts: ['reins_anchor'] });

        const bagSockPt = torsoSpec.evalSurfaceAt(L.saddleZ - 0.18 * S, sgn * 1.10, 0.07 * S);
        addSocket(`saddlebag_${side}`, bodyPivot, bagSockPt, [0, sgn * Math.PI * 0.5, 0], { accepts: ['prop_small', 'pickup'] });
    }

    const headTopPt = evalCreatureHeadPoint(headSpec, 0.22, 0, 0.05 * S);
    addSocket('head_top', headOffset, headTopPt, [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    const mouthParent = (facial && facial.jawPivot) ? facial.jawPivot : headOffset;
    const mouthPos = (facial && facial.jawMouthAnchorLocal) ? facial.jawMouthAnchorLocal : [0, -0.04 * S, L.headLen * 0.80];
    addSocket('mouth_fx', mouthParent, mouthPos, [0, 0, 0], { accepts: ['vfx_breath'] });

    addAutoCollider(torsoMesh, { name: 'col_pangolin_body', type: 'capsule', parentNode: bodyPivot, layer: 'creature', axis: 'z' });
    addAutoCollider(headMesh, { name: 'col_pangolin_head', type: 'sphere', parentNode: headOffset, layer: 'creature' });

    const avgLegLen = (frontLegLen + rearLegLen) * 0.5;
    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {
            legLength: Number(avgLegLen.toFixed(4)),
            frontLegLength: Number(frontLegLen.toFixed(4)),
            rearLegLength: Number(rearLegLen.toFixed(4)),
            hipHeight: Number(L.hipY.toFixed(4)),
            axleSpan: Number((L.frontZ - L.rearZ).toFixed(4)),
            saddleStraddleWidth: Number((sMid.rx * 2).toFixed(4)),
            riderPelvisPitchDeg: 0,
            stirrupDropY: Number((0.29 * S).toFixed(4))
        }
    });
}