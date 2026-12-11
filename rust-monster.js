// Asset: rust_monster | Pack: animal_wild | OpenPoly3D V1.0 Recipe
// Quadruped subterranean insectoid aberration with overlapping chitin carapace, feathery antennae, and twin-lobed propeller tail.
// Hybrid-skinned quadruped_creature rig with articulated neck, jaw, 4 digitigrade legs, antennae, and tail.

export const meta = {
    id: 'rust_monster',
    name: 'Rust Monster',
    pack: 'animal_wild',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.98, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_sockets', 'creature_npc'],
    sceneTags: ['monster', 'dungeon', 'insectoid', 'quadruped', 'fantasy', 'aberration'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ochre_rust', options: ['ochre_rust', 'verdigris_copper', 'slag_obsidian'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 1.38, min: 1.22, max: 1.56, step: 0.06 },
        antennaSpan: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.35, step: 0.1 },
        carapaceTier: { type: 'number', group: 'structure', default: 2, min: 0, max: 3, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Ochre Rust Hunter', values: { colorway: 'ochre_rust', accentColor: '', bodyLength: 1.38, antennaSpan: 1.0, carapaceTier: 2, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Molting Juvenile', values: { colorway: 'ochre_rust', accentColor: '', bodyLength: 1.22, antennaSpan: 0.75, carapaceTier: 0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Slag Dreadnought', values: { colorway: 'slag_obsidian', accentColor: '', bodyLength: 1.56, antennaSpan: 1.35, carapaceTier: 3, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Cavern Seeker', values: { colorway: 'verdigris_copper', accentColor: '#00E5FF', bodyLength: 1.4, antennaSpan: 1.15, carapaceTier: 2, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Verdigris Scavenger', values: { colorway: 'verdigris_copper', accentColor: '#FF9E2C', bodyLength: 1.46, antennaSpan: 1.25, carapaceTier: 1, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['mimic_treasure_chest', 'corroded_iron_sword', 'cavern_ore_vein', 'dungeon_stone_pillar'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset,
        createCreatureTorsoSpec, makeCreatureHeadLoft, evalCreatureHeadPoint, buildCreatureFacialFeatures,
        buildCreatureNeck, buildCreatureTail,
        makeConformedHeadArmor, makeConformedSaddlePad, makeConformedLimbCuff,
        makeSkinnedLimb, makeSkinnedTube, makeSculptedPawOrHoof,
        makeRoundedBox, makeBeveledExtrude, makeCurvedPatch, makeSmoothBlob, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ochre_rust', 'verdigris_copper', 'slag_obsidian'], 'ochre_rust');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 1.22, 1.56, 1.38);
    const antennaSpan = clamp(options.antennaSpan, 0.75, 1.35, 1.0);
    const carapaceTier = clampInt(options.carapaceTier, 0, 3, 2);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, antennaSpan, carapaceTier, nightMode, scale: S });

    const PALETTES = {
        ochre_rust: {
            hide: '#C87846', chitin: '#8E3822', chitinDark: '#522015', belly: '#E5BC8A',
            metal: '#7D685C', eye: '#FFB830', glow: '#FF7B24', gum: '#4D221E'
        },
        verdigris_copper: {
            hide: '#9E6A4B', chitin: '#3D7E73', chitinDark: '#234945', belly: '#D8C9A8',
            metal: '#8A6A52', eye: '#52F2E8', glow: '#00E5FF', gum: '#3B282A'
        },
        slag_obsidian: {
            hide: '#5C443B', chitin: '#342A2D', chitinDark: '#1E181B', belly: '#9A7B68',
            metal: '#635B59', eye: '#FF5E3A', glow: '#FF451C', gum: '#381B1A'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.ochre_rust;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        len: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.30 * S,
        chestRy: 0.27 * S,
        hipY: 0.58 * S,
        frontZ: bodyLength * 0.30 * S,
        rearZ: -bodyLength * 0.31 * S,
        neckH: 0.20 * S,
        neckFwd: 0.24 * S,
        headLen: 0.36 * S,
        antennaLen: 0.64 * antennaSpan * S,
        tailLen: 0.76 * S,
        footClearY: 0.048 * S,
        carapaceTier
    });

    const matHide = makeMat('mat_rust_hide', 'organic_skin', {
        color: pal.hide, roughness: 0.54, metalness: 0.03, microKind: 'hide_wrinkle', weathering: 'subtle'
    });
    const matChitin = makeMat('mat_rust_chitin', 'primary_surface', {
        color: pal.chitin, roughness: 0.42, metalness: 0.08, microKind: 'scales', weathering: 'subtle'
    });
    const matChitinDark = makeMat('mat_rust_chitin_dark', 'secondary_trim', {
        color: pal.chitinDark, roughness: 0.48, metalness: 0.12, microKind: 'horn_bone'
    });
    const matBelly = makeMat('mat_rust_belly', 'cloth_accent', {
        color: pal.belly, roughness: 0.68, metalness: 0.02, microKind: 'leather'
    });
    const matScrap = makeMat('mat_rust_scrap', 'metal_hardware', {
        color: pal.metal, roughness: 0.36, metalness: 0.54, hdrMetalness: 0.84, weathering: 'subtle'
    });
    const matGum = makeMat('mat_rust_gum', 'organic_skin', {
        color: pal.gum, roughness: 0.32, metalness: 0.02
    });
    const matGlow = makeMat('mat_rust_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const decalMark = makeCanvasDecal('decal_carapace_mottle', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5;
        const grad = ctx.createRadialGradient(cx, cy, w * 0.05, cx, cy, w * 0.46);
        grad.addColorStop(0, 'rgba(255, 165, 82, 0.55)');
        grad.addColorStop(0.55, 'rgba(138, 48, 24, 0.35)');
        grad.addColorStop(1, 'rgba(54, 18, 12, 0.0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.46, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = 'rgba(245, 206, 152, 0.48)';
        ctx.lineWidth = w * 0.022;
        for (let i = 0; i < 3; i++) {
            ctx.beginPath();
            ctx.arc(cx, cy, w * (0.14 + i * 0.11), -Math.PI * 0.78, -Math.PI * 0.22);
            ctx.stroke();
        }
        ctx.fillStyle = 'rgba(255, 224, 178, 0.42)';
        const spots = [[0.34, 0.42, 0.032], [0.66, 0.44, 0.028], [0.5, 0.28, 0.024], [0.42, 0.62, 0.022], [0.60, 0.60, 0.026]];
        for (const [sx, sy, sr] of spots) {
            ctx.beginPath();
            ctx.arc(w * sx, h * sy, w * sr, 0, Math.PI * 2);
            ctx.fill();
        }
    }, { size: 256, clipCircle: true, roughness: 0.48, metalness: 0.06, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ochre_rust;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_rust_hide) matByName.mat_rust_hide.color.set(p.hide);
        if (matByName.mat_rust_chitin) matByName.mat_rust_chitin.color.set(p.chitin);
        if (matByName.mat_rust_chitin_dark) matByName.mat_rust_chitin_dark.color.set(p.chitinDark);
        if (matByName.mat_rust_belly) matByName.mat_rust_belly.color.set(p.belly);
        if (matByName.mat_rust_scrap) matByName.mat_rust_scrap.color.set(p.metal);
        if (matByName.mat_rust_gum) matByName.mat_rust_gum.color.set(p.gum);
        if (matByName.mat_rust_glow) {
            matByName.mat_rust_glow.color.set(g);
            setDayEmissive(matByName.mat_rust_glow, g, 0.22);
            setNightEmissive(matByName.mat_rust_glow, g, 1.45);
        }
    });

    // 1. Primary Body Pivot & Torso
    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-20, 20], y: [-35, 35], z: [-15, 15] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.88, 0.90, 0.055 * S, {
        proportionMode: 'chibi_steed',
        dorsalRidge: 0.08,
        sternalKeel: 0.06,
        bellyFlat: 0.14,
        muscleProfile: { pectoralBulge: 0.10, ribFluting: 0.04, flankTuck: 0.08, haunchFlare: 0.12 }
    });
    const torsoMesh = markNamedPart(makeMesh('rust_torso', torsoSpec.makeTorsoGeo({ tubularSeg: 18, radialSeg: 16 }), matHide));
    bodyPivot.add(torsoMesh);

    // Ventral belly scutes (3-zone countershading)
    const scuteZs = [L.halfL * 0.42, 0.0, -L.halfL * 0.42];
    for (let i = 0; i < scuteZs.length; i++) {
        const zVal = scuteZs[i];
        const sSlice = torsoSpec.evalAtZ(zVal);
        const scuteW = sSlice.rx * 1.18;
        const scuteL = L.len * 0.22;
        const scuteGeo = makeCurvedPatch(scuteW, scuteL, 0.016 * S, 1.35 / S, 0.45 / S, { segX: 6, segY: 3, oval: 0.72 });
        const scuteMesh = makeMesh(`belly_scute_${i + 1}`, scuteGeo, matBelly);
        scuteMesh.position.set(0, sSlice.botY + 0.008 * S, zVal);
        scuteMesh.rotation.set(Math.PI * 0.5, 0, 0);
        bodyPivot.add(scuteMesh);
        scuteGeo.dispose();
    }

    // 2. Overlapping Dorsal Carapace Plates (Structure Knob: carapaceTier 0..3)
    let heroPlateMesh = null;
    const plateSpecs = L.carapaceTier === 0
        ? [{ z0: -L.halfL * 0.45, z1: L.halfL * 0.45, span: 118, thick: 0.022 * S, clr: 0.008 * S, mat: matChitin }]
        : [
            { z0: L.halfL * 0.22, z1: L.halfL * 0.72, span: 136, thick: 0.026 * S, clr: 0.010 * S, mat: matChitin },
            { z0: -L.halfL * 0.08, z1: L.halfL * 0.34, span: 144, thick: 0.028 * S, clr: 0.019 * S, mat: matChitin },
            { z0: -L.halfL * 0.42, z1: L.halfL * 0.02, span: 140, thick: 0.026 * S, clr: 0.027 * S, mat: matChitin },
            { z0: -L.halfL * 0.76, z1: -L.halfL * 0.32, span: 128, thick: 0.024 * S, clr: 0.016 * S, mat: matChitinDark }
        ];

    for (let i = 0; i < plateSpecs.length; i++) {
        const ps = plateSpecs[i];
        const plateGeo = makeConformedSaddlePad(torsoSpec, ps.z0, ps.z1, {
            segZ: 6, segA: 12, spanAngleDeg: ps.span, thickness: ps.thick, clearance: ps.clr
        });
        const plateMesh = markNamedPart(makeMesh(`carapace_plate_${i + 1}`, plateGeo, ps.mat));
        bodyPivot.add(plateMesh);
        if (i === 0 || (L.carapaceTier >= 1 && i === 1)) heroPlateMesh = plateMesh;
        plateGeo.dispose();
    }

    if (heroPlateMesh) {
        mountSurfaceDecal('carapace_mottle_decal', heroPlateMesh, decalMark, [0.22 * S, 0.22 * S], {
            face: '+y', shape: 'circle', surfaceOffset: 0.005, conformToSurface: 'auto', parent: bodyPivot
        });
    }

    // Dorsal spine nodules & flank spikes for carapaceTier >= 2
    if (L.carapaceTier >= 2) {
        const ridgeZs = [L.halfL * 0.48, L.halfL * 0.16, -L.halfL * 0.16, -L.halfL * 0.48];
        for (let i = 0; i < ridgeZs.length; i++) {
            const zR = ridgeZs[i];
            const ptTop = torsoSpec.evalSurfaceAt(zR, 0, 0.026 * S);
            const ridgeGeo = makeRoundedBox(0.052 * S, 0.056 * S, 0.11 * S, 0.016 * S, 2, 2.3, 0.62);
            const ridge = makeMesh(`dorsal_crest_${i + 1}`, ridgeGeo, matChitinDark);
            ridge.position.set(ptTop[0], ptTop[1], ptTop[2]);
            ridge.rotation.set(-0.22 + (rand() - 0.5) * 0.05, 0, 0);
            bodyPivot.add(ridge);
            ridgeGeo.dispose();
        }
    }

    if (L.carapaceTier >= 3) {
        const flankZs = [L.halfL * 0.34, -L.halfL * 0.04, -L.halfL * 0.40];
        for (let i = 0; i < flankZs.length; i++) {
            for (const side of ['l', 'r']) {
                const sgn = side === 'l' ? 1 : -1;
                const fr = torsoSpec.evalSurfaceFrameAt(flankZs[i], sgn * 1.18, 0.014 * S);
                const spGeo = makeRoundedBox(0.038 * S, 0.088 * S, 0.052 * S, 0.012 * S, 2, 2.4, 0.38);
                const sp = makeMesh(`flank_spike_${i + 1}_${side}`, spGeo, matChitinDark);
                sp.position.set(...fr.pos);
                sp.rotation.set(-0.34, 0, -sgn * 1.12);
                bodyPivot.add(sp);
                spGeo.dispose();
            }
        }
    }

    // Hero Asymmetry: Half-corroded iron shield/blade scrap clinging to right carapace flank + oxidized ore nodule on left shoulder
    if (L.carapaceTier >= 1) {
        const scrapFr = torsoSpec.evalSurfaceFrameAt(-L.halfL * 0.14, -0.92, 0.018 * S);
        const scrapGeo = makeBeveledExtrude([
            [-0.065 * S, -0.055 * S], [0.055 * S, -0.062 * S], [0.072 * S, 0.018 * S],
            [0.015 * S, 0.068 * S], [-0.058 * S, 0.042 * S]
        ], 0.022 * S, 0.005 * S, { axis: 'z', bevelSegments: 2 });
        const scrapMesh = markNamedPart(makeMesh('corroded_scrap_trophy_r', scrapGeo, matScrap));
        scrapMesh.position.set(...scrapFr.pos);
        scrapMesh.rotation.set(0.18, -Math.PI * 0.5 + 0.28, -0.58);
        bodyPivot.add(scrapMesh);
        scrapGeo.dispose();

        const bossGeo = makeSmoothBlob(0.026 * S, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 1.1, scaleY: 0.65, scaleZ: 1.1, seed: 17 });
        const bossMesh = makeMesh('corroded_scrap_rivet_r', bossGeo, matGlow);
        bossMesh.position.set(scrapFr.pos[0] - 0.016 * S, scrapFr.pos[1] + 0.010 * S, scrapFr.pos[2] + 0.012 * S);
        bodyPivot.add(bossMesh);
        bossGeo.dispose();

        const oreFr = torsoSpec.evalSurfaceFrameAt(L.halfL * 0.44, 0.78, 0.012 * S);
        const oreGeo = makeSmoothBlob(0.036 * S, { wSeg: 8, hSeg: 6, amp: 0.22, scaleX: 1.2, scaleY: 0.82, scaleZ: 0.95, seed: 31 });
        const oreMesh = makeMesh('oxide_crust_cluster_l', oreGeo, matScrap);
        oreMesh.position.set(...oreFr.pos);
        bodyPivot.add(oreMesh);
        oreGeo.dispose();
    }

    // 3. Neck, Head, Mandibles & Feathery Antennae
    const headSpec = {
        headProfile: 'arthropod_insect',
        headLen: L.headLen,
        craniumW: 0.24 * S,
        craniumH: 0.20 * S,
        snoutW: 0.13 * S,
        snoutH: 0.105 * S,
        snoutDrop: 0.022 * S,
        browRidge: 0.026 * S,
        orbitIndent: 0.012 * S
    };

    const neckRes = buildCreatureNeck(torsoSpec, bodyPivot, matHide, {
        scale: S, name: 'rust_neck', zNeck: L.halfL * 0.80,
        neckH: L.neckH, neckFwd: L.neckFwd,
        rBase: 0.145 * S, rMid: 0.118 * S, rTip: 0.095 * S,
        craniumW: headSpec.craniumW, craniumH: headSpec.craniumH, boneCount: 3
    });

    for (let i = 0; i < 2; i++) {
        const uNeck = 0.28 + i * 0.36;
        const dInfo = neckRes.evalNeckAt(uNeck, 0.012 * S);
        const nPlateGeo = makeRoundedBox(0.16 * S, 0.032 * S, 0.10 * S, 0.010 * S, 2, 2.3);
        const nPlate = makeMesh(`neck_dorsal_plate_${i + 1}`, nPlateGeo, matChitin);
        nPlate.position.set(...dInfo.localPos);
        nPlate.rotation.set(-0.28, 0, 0);
        dInfo.bone.add(nPlate);
        nPlateGeo.dispose();

        const vInfo = neckRes.evalNeckSurfaceAt(uNeck, Math.PI, 0.004 * S);
        const vPlateGeo = makeRoundedBox(0.11 * S, 0.020 * S, 0.075 * S, 0.007 * S, 2, 2.2);
        const vPlate = makeMesh(`neck_ventral_scute_${i + 1}`, vPlateGeo, matBelly);
        vPlate.position.set(...vInfo.localPos);
        vPlate.rotation.set(vInfo.rotX, 0, 0);
        vInfo.bone.add(vPlate);
        vPlateGeo.dispose();
    }

    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckRes.tipBone, [0, 0, 0], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-28, 32], y: [-45, 45], z: [-22, 22] }
    }));
    const headOffset = makeBoneOffset(headPivot, 'head_pitch_offset', [0.18, 0, 0], [0, 0, 0], { isPreview: false });

    const headMesh = markNamedPart(makeMesh('rust_head', makeCreatureHeadLoft(headSpec), matHide));
    headOffset.add(headMesh);

    const faceRes = buildCreatureFacialFeatures(headSpec, headMesh, headPivot, {
        skin: matHide, primary: matChitin, trim: matBelly, horn: matChitinDark, gum: matGum, teeth: matChitinDark
    }, {
        faceHost: headOffset,
        archetypeRole: 'arthropod_insect',
        irisColor: pal.eye,
        pupilShape: 'round',
        hasArticulatedJaw: true,
        jawOpenRatio: 0.06,
        fangPairs: 1
    });

    const headShieldGeo = makeConformedHeadArmor(headSpec, {
        tStart: 0.06, tEnd: 0.72, clearance: 0.012 * S, thickness: 0.018 * S, spanAngleDeg: 74, crestHeight: 0.016 * S
    });
    headOffset.add(markNamedPart(makeMesh('rust_head_crest', headShieldGeo, matChitin)));
    headShieldGeo.dispose();

    // Sculpted chitin mandibles flanking the mouth
    const jawHost = (faceRes && faceRes.jawHost) || headOffset;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const mPts = [
            [sgn * 0.048 * S, -0.022 * S, L.headLen * 0.56],
            [sgn * 0.072 * S, -0.032 * S, L.headLen * 0.76],
            [sgn * 0.030 * S, -0.028 * S, L.headLen * 0.92]
        ];
        const mGeo = makeTaperedTube(mPts, [0.022 * S, 0.017 * S, 0.006 * S], 10, 8, { profile: 'd_trim', capEnds: true });
        const mMesh = makeMesh(`mandible_${side}`, mGeo, matChitinDark);
        jawHost.add(mMesh);
        mGeo.dispose();
    }

    // Iconic Feathery Rust-Detecting Antennae (2-bone skinned stalks + feather fronds + glowing sensor tips)
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const antOrigin = evalCreatureHeadPoint(headSpec, 0.52, sgn * 36, -0.008 * S);
        const antPivot = markNamedPart(makeBonePivot(`antenna_${side}_pivot`, headOffset, antOrigin, {
            role: 'antenna_sway', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
            limitsDeg: { x: [-30, 35], y: [-40, 40], z: [-25, 25] }
        }));

        const aLen = L.antennaLen;
        const antPts = [
            [0, 0, -0.015 * S],
            [sgn * aLen * 0.22, aLen * 0.28, aLen * 0.28],
            [sgn * aLen * 0.44, aLen * 0.34, aLen * 0.62],
            [sgn * aLen * 0.34, aLen * 0.14, aLen * 0.96]
        ];
        const antRes = makeSkinnedTube(`antenna_stalk_${side}`, antPts, [0.022 * S, 0.016 * S, 0.012 * S, 0.007 * S], matChitin, {
            boneCount: 2, bonePrefix: `antenna_${side}`, parent: antPivot, tubularSeg: 14, radialSeg: 8
        });
        for (const ab of antRes.bones) {
            registerJoint(ab, {
                role: 'antenna_sway', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y', 'z'],
                limitsDeg: { x: [-25, 25], y: [-30, 30], z: [-20, 20] }
            });
        }

        // Feathery sensor barbs distributed along the outer bone
        const bMid = antRes.bones[0];
        const bTip = antRes.bones[1];
        const frondData = [
            { host: bMid, pos: [sgn * aLen * 0.10, aLen * 0.12, aLen * 0.14], len: 0.075 * S },
            { host: bMid, pos: [sgn * aLen * 0.20, aLen * 0.22, aLen * 0.28], len: 0.095 * S },
            { host: bTip, pos: [sgn * aLen * 0.04, aLen * 0.03, aLen * 0.08], len: 0.110 * S },
            { host: bTip, pos: [sgn * aLen * 0.06, aLen * 0.01, aLen * 0.22], len: 0.115 * S },
            { host: bTip, pos: [sgn * aLen * 0.02, -aLen * 0.04, aLen * 0.36], len: 0.092 * S }
        ];
        for (let fi = 0; fi < frondData.length; fi++) {
            const fd = frondData[fi];
            for (const fDir of [-1, 1]) {
                const fGeo = makeRoundedBox(fd.len, 0.014 * S, 0.028 * S, 0.005 * S, 1, 2.2, 0.55);
                const fMesh = makeMesh(`antenna_frond_${side}_${fi + 1}_${fDir > 0 ? 'o' : 'i'}`, fGeo, matBelly);
                fMesh.position.set(fd.pos[0] + fDir * fd.len * 0.42, fd.pos[1] + 0.006 * S, fd.pos[2]);
                fMesh.rotation.set(0.18, -fDir * 0.42, fDir * 0.24);
                fd.host.add(fMesh);
                fGeo.dispose();
            }
        }

        const tipBulbGeo = makeSmoothBlob(0.022 * S, { wSeg: 8, hSeg: 6, amp: 0.12, scaleX: 1.0, scaleY: 0.85, scaleZ: 1.45, seed: side === 'l' ? 5 : 9 });
        const tipBulb = markNamedPart(makeMesh(`antenna_tip_${side}`, tipBulbGeo, matGlow));
        tipBulb.position.set(...antRes.tipLocalPos);
        antRes.tipBone.add(tipBulb);
        tipBulbGeo.dispose();
    }

    // 4. Four Insectoid-Quadruped Digitigrade Legs (+X Rotation Sign Law)
    const deg = Math.PI / 180;
    let frontLegLen = L.hipY;
    let rearLegLen = L.hipY;

    for (const [prefix, isFront, zPos] of [['f', true, L.frontZ], ['r', false, L.rearZ]]) {
        const restX = isFront ? 10 : -18;
        const lowerX = isFront ? -14 : 38;
        const ankleX = isFront ? -4 : -20;
        const a1 = restX * deg;
        const a2 = (restX + lowerX) * deg;
        const a3 = (restX + lowerX + ankleX) * deg;
        const cosSum = Math.cos(a1) * 0.40 + Math.cos(a2) * 0.36 + Math.cos(a3) * 0.24;

        const sLeg = torsoSpec.evalAtZ(zPos);
        const originY = sLeg.cy - sLeg.ry * 0.24;
        const totalDrop = (L.hipY + originY - L.footClearY) / Math.max(0.6, cosSum);
        if (isFront) frontLegLen = totalDrop; else rearLegLen = totalDrop;

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const legOrigin = [sgn * (sLeg.rx * 0.78), originY, zPos];

            // Static chitin coxa/haunch cap on bodyPivot
            const capGeo = makeSmoothBlob(0.115 * S, { wSeg: 10, hSeg: 8, amp: 0.08, scaleX: 0.85, scaleY: 1.05, scaleZ: 1.25, seed: isFront ? 11 : 23 });
            const capMesh = makeMesh(`haunch_cap_${prefix}${side}`, capGeo, matChitin);
            capMesh.position.set(sgn * (sLeg.rx * 0.76), originY + 0.035 * S, zPos);
            bodyPivot.add(capMesh);
            capGeo.dispose();

            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, matHide, {
                digitigrade: true,
                upperLen: totalDrop * 0.40,
                lowerLen: totalDrop * 0.36,
                tarsusLen: totalDrop * 0.24,
                rTop: 0.088 * S,
                rJoint: 0.060 * S,
                rEnd: 0.044 * S,
                chubbyFlare: 0.18,
                profile: 'anatomical_leg',
                isLeg: true,
                origin: legOrigin,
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

            if (L.carapaceTier >= 2) {
                const greaveGeo = makeConformedLimbCuff(leg, {
                    segment: 'lower', yStartFrac: 0.12, yEndFrac: 0.86,
                    clearance: 0.012 * S, flareTop: 0.008 * S, flareBot: 0.006 * S, radialSeg: 10
                });
                const greave = makeMesh(`leg_greave_${prefix}${side}`, greaveGeo, matChitinDark);
                leg.lowerAttachFrame.add(greave);
                greaveGeo.dispose();
            }

            const foot = makeSculptedPawOrHoof(`foot_${prefix}${side}`, 'reptile_talon', {
                primary: matHide, claw: matChitinDark, pad: matBelly
            }, { scale: 0.88 * S });
            foot.position.set(...leg.footLocalPos);
            foot.rotation.set(...leg.footWorldFlatRot);
            leg.ankleBone.add(foot);
        }
    }

    // 5. Segmented Tail & Iconic Twin-Lobed Propeller Paddle
    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matHide, {
        scale: S, style: 'terrestrial', name: 'rust_tail',
        zAttach: -L.halfL * 0.80,
        points: [
            [0, 0, 0],
            [0, 0.04 * S, -L.tailLen * 0.34],
            [0, 0.10 * S, -L.tailLen * 0.70],
            [0, 0.06 * S, -L.tailLen]
        ],
        radii: [0.115 * S, 0.088 * S, 0.064 * S, 0.044 * S],
        boneCount: 3, bonePrefix: 'tail'
    });
    for (let ti = 0; ti < tailRes.bones.length; ti++) {
        const tb = tailRes.bones[ti];
        registerJoint(tb, {
            role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'],
            limitsDeg: { x: [-25, 30], y: [-40, 40] }
        });
        if (ti < 2) {
            const rRing = (0.096 - ti * 0.022) * S;
            const ringGeo = makeRoundedBox(rRing * 1.9, rRing * 0.95, 0.095 * S, 0.018 * S, 2, 2.3);
            const ringMesh = makeMesh(`tail_ring_${ti + 1}`, ringGeo, matChitin);
            ringMesh.position.set(0, rRing * 0.52, -0.06 * S);
            tb.add(ringMesh);
            ringGeo.dispose();
        }
    }

    // Twin-lobed propeller paddle at tail tip
    const paddleHubGeo = makeSmoothBlob(0.056 * S, { wSeg: 10, hSeg: 8, amp: 0.06, scaleX: 1.05, scaleY: 0.78, scaleZ: 1.25, seed: 41 });
    const paddleHub = markNamedPart(makeMesh('tail_paddle_hub', paddleHubGeo, matChitinDark));
    paddleHub.position.set(0, 0, -0.015 * S);
    tailRes.tipBone.add(paddleHub);
    paddleHubGeo.dispose();

    const vanePts = [
        [0, 0], [0.14 * S, 0.04 * S], [0.22 * S, 0.14 * S],
        [0.18 * S, 0.25 * S], [0.06 * S, 0.28 * S], [-0.02 * S, 0.16 * S]
    ];
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const vaneGeo = makeBeveledExtrude(vanePts, 0.020 * S, 0.006 * S, { axis: 'y', bevelSegments: 2 });
        const vaneMesh = markNamedPart(makeMesh(`tail_paddle_vane_${side}`, vaneGeo, matChitin));
        vaneMesh.position.set(sgn * 0.018 * S, 0, -0.02 * S);
        vaneMesh.rotation.set(0.14, sgn > 0 ? Math.PI * 0.56 : -Math.PI * 0.56 + Math.PI, sgn * 0.22);
        tailRes.tipBone.add(vaneMesh);
        vaneGeo.dispose();

        const veinGeo = makeRoundedBox(0.024 * S, 0.026 * S, 0.14 * S, 0.008 * S, 1, 2.2);
        const veinMesh = makeMesh(`tail_paddle_vein_${side}`, veinGeo, matGlow);
        veinMesh.position.set(sgn * 0.075 * S, 0.018 * S, -0.11 * S);
        veinMesh.rotation.set(0.10, -sgn * 0.52, sgn * 0.18);
        tailRes.tipBone.add(veinMesh);
        veinGeo.dispose();
    }

    // 6. Standard Sockets & Colliders
    const dorsalSeatPt = torsoSpec.evalSurfaceAt(0, 0, 0.048 * S);
    addSocket('rider_seat', bodyPivot, dorsalSeatPt, [0, 0, 0], { accepts: ['character_rider'] });
    addSocket('head_top', headOffset, [0, 0.13 * S, L.headLen * 0.25], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', jawHost, [0, -0.02 * S, L.headLen * 0.88], [0, 0, 0], { accepts: ['vfx_breath'] });

    addAutoCollider(bodyPivot, { name: 'col_rust_body', type: 'capsule', parentNode: bodyPivot, layer: 'creature', axis: 'z' });
    addAutoCollider(headPivot, { name: 'col_rust_head', type: 'sphere', parentNode: headPivot, layer: 'creature' });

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
            axleSpan: Number((L.frontZ - L.rearZ).toFixed(4))
        }
    });
}