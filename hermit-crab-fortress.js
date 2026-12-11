// Asset: hermit_crab_fortress | Pack: mecha_kaiju | OpenPoly3D V1.0 Recipe
// Hero Kaiju Creature Mount: Armored Giant Hermit Crab carrying a Spiral Conch Shell crowned with a Medieval Stone Citadel.
export const meta = {
    id: 'hermit_crab_fortress',
    name: 'Hermit Crab Fortress with Castle Shell',
    pack: 'mecha_kaiju',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rideable_mount', 'equippable_sockets', 'boss_kaiju'],
    sceneTags: ['hermit_crab', 'fortress', 'castle', 'kaiju', 'creature', 'fantasy', 'crustacean'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'coral_citadel', options: ['coral_citadel', 'abyssal_bastion', 'sunstone_keep'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shellHeight: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 },
        fortressTier: { type: 'number', group: 'structure', default: 2, min: 0, max: 3, step: 1 },
        clawPose: { type: 'number', group: 'structure', default: 0.25, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Coral Citadel', values: { colorway: 'coral_citadel', accentColor: '', shellHeight: 1.0, fortressTier: 2, clawPose: 0.25, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Wild Shell Crab', values: { colorway: 'coral_citadel', accentColor: '', shellHeight: 0.85, fortressTier: 0, clawPose: 0.0, nightMode: false, scale: 0.8 } },
        grand_max: { label: 'Grand Siege Keep', values: { colorway: 'sunstone_keep', accentColor: '', shellHeight: 1.25, fortressTier: 3, clawPose: 0.5, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Abyssal Night Watch', values: { colorway: 'abyssal_bastion', accentColor: '#00E5FF', shellHeight: 1.05, fortressTier: 2, clawPose: 0.75, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Sunstone Outpost', values: { colorway: 'sunstone_keep', accentColor: '#C93B4B', shellHeight: 0.95, fortressTier: 1, clawPose: 1.0, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['kraken_harbor_watchtower', 'coral_reef_ballista', 'coastal_siege_ram', 'tidal_knight_champion'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, makeOffsetGroup, mountPivotAtLocal, makeStrutBetween,
        createCreatureTorsoSpec, makeCreatureHeadLoft, buildCreatureFacialFeatures, buildStylizedEye,
        makeSkinnedLimb, makeSculptedPawOrHoof, makeConformedLimbCuff,
        makeRoundedBox, makeLatheProfile, makeLoftSurface, makeTaperedTube, makeRecessedPanel,
        makeSmoothBlob, makeCurvedPatch, makeSubdividedSheet,
        makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addCollider, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['coral_citadel', 'abyssal_bastion', 'sunstone_keep'], 'coral_citadel');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shellHeight = clamp(options.shellHeight, 0.85, 1.25, 1.0);
    const fortressTier = clampInt(options.fortressTier, 0, 3, 2);
    const clawPose = clamp(options.clawPose, 0.0, 1.0, 0.25);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, shellHeight, fortressTier, clawPose, nightMode, scale: S });

    const PALETTES = {
        coral_citadel: {
            chitin: '#D14D3B', belly: '#F0B78C', shell: '#D9C5A3', shellRib: '#B89E78',
            stone: '#7A828E', stoneDark: '#575E69', roof: '#3A495E', wood: '#8C5B32',
            brass: '#D4A24C', iron: '#3A414A', banner: '#2F6FD6', glow: '#FF9E2C', iris: '#1E293B'
        },
        abyssal_bastion: {
            chitin: '#2E6B7E', belly: '#8FC1C9', shell: '#8B949E', shellRib: '#66707C',
            stone: '#4F5763', stoneDark: '#363C47', roof: '#262C36', wood: '#5A4032',
            brass: '#B8C4D0', iron: '#2A3038', banner: '#C93B4B', glow: '#00E5FF', iris: '#FF9E2C'
        },
        sunstone_keep: {
            chitin: '#D96B27', belly: '#F4CE9E', shell: '#EDE0C8', shellRib: '#C9B38C',
            stone: '#C4A67A', stoneDark: '#967B55', roof: '#3B8C5A', wood: '#7D4E28',
            brass: '#E2B34B', iron: '#433D38', banner: '#B8323B', glow: '#FFB833', iris: '#1F2937'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.coral_citadel;
    const bannerHex = resolveHex(accentColor, pal.banner);
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        shellHeight,
        fortressTier,
        clawPose,
        bodyLen: 1.26 * S,
        halfL: 0.63 * S,
        chestRx: 0.44 * S,
        chestRy: 0.27 * S,
        hipY: 0.60 * S,
        frontZ: 0.34 * S,
        rearZ: -0.26 * S,
        headLen: 0.34 * S,
        shellBaseY: 0.14 * S,
        shellBaseZ: -0.18 * S,
        rShell: 0.62 * S,
        wallY: 0.62 * S * shellHeight,
        wallZ: -0.44 * S,
        rWall: 0.56 * S,
        wallH: 0.34 * S * shellHeight,
        rKeep: 0.29 * S,
        keepH: 0.68 * S * shellHeight,
        rTower: 0.16 * S,
        towerH: 0.46 * S * shellHeight
    });

    const matChitin = makeMat('mat_crab_chitin', 'organic_skin', { color: pal.chitin, roughness: 0.42, metalness: 0.06, microKind: 'scales', aoMode: 'warm' });
    const matBelly = makeMat('mat_crab_belly', 'organic_skin', { color: pal.belly, roughness: 0.48, metalness: 0.03, aoMode: 'warm' });
    const matShell = makeMat('mat_spiral_shell', 'stone_mineral', { color: pal.shell, roughness: 0.72, metalness: 0.02, microKind: 'horn_bone', aoMode: 'warm' });
    const matShellRib = makeMat('mat_shell_rib', 'stone_mineral', { color: pal.shellRib, roughness: 0.78, metalness: 0.02, microKind: 'stone' });
    const matStone = makeMat('mat_castle_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone' });
    const matStoneDark = makeMat('mat_castle_stone_dark', 'stone_mineral', { color: pal.stoneDark, roughness: 0.90, metalness: 0.02, microKind: 'stone' });
    const matRoof = makeMat('mat_roof_slate', 'secondary_trim', { color: pal.roof, roughness: 0.62, metalness: 0.05, microKind: 'roof_tiles' });
    const matWood = makeMat('mat_fortress_wood', 'wood_natural', { color: pal.wood, roughness: 0.74, metalness: 0.03, microKind: 'wood' });
    const matBrass = makeMat('mat_brass_trim', 'metal_hardware', { color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88 });
    const matIron = makeMat('mat_dark_iron', 'metal_hardware', { color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.84 });
    const matBanner = makeMat('mat_banner_cloth', 'cloth_accent', { color: bannerHex, roughness: 0.82, metalness: 0.01, microKind: 'cloth_fold', side: THREE.DoubleSide });
    const matGlow = makeMat('mat_fortress_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matHeraldry = makeCanvasDecal('mat_castle_heraldry', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = bannerHex;
        ctx.beginPath();
        ctx.moveTo(w * 0.12, h * 0.08);
        ctx.lineTo(w * 0.88, h * 0.08);
        ctx.lineTo(w * 0.88, h * 0.56);
        ctx.quadraticCurveTo(w * 0.88, h * 0.84, w * 0.50, h * 0.94);
        ctx.quadraticCurveTo(w * 0.12, h * 0.84, w * 0.12, h * 0.56);
        ctx.closePath();
        ctx.fill();
        ctx.lineWidth = w * 0.045;
        ctx.strokeStyle = pal.brass;
        ctx.stroke();
        ctx.fillStyle = '#FFF6E5';
        ctx.beginPath();
        ctx.arc(w * 0.50, h * 0.52, w * 0.16, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(w * 0.30, h * 0.36, w * 0.11, Math.PI * 0.2, Math.PI * 1.35);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(w * 0.70, h * 0.36, w * 0.11, -Math.PI * 0.35, Math.PI * 0.8);
        ctx.stroke();
        ctx.fillStyle = pal.brass;
        ctx.beginPath();
        ctx.moveTo(w * 0.34, h * 0.28);
        ctx.lineTo(w * 0.38, h * 0.18);
        ctx.lineTo(w * 0.44, h * 0.24);
        ctx.lineTo(w * 0.50, h * 0.15);
        ctx.lineTo(w * 0.56, h * 0.24);
        ctx.lineTo(w * 0.62, h * 0.18);
        ctx.lineTo(w * 0.66, h * 0.28);
        ctx.closePath();
        ctx.fill();
    }, { size: 256, roughness: 0.45, metalness: 0.15, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.coral_citadel;
        const bHex = rHex(applied.accentColor, p.banner);
        const gHex = rHex(applied.accentColor, p.glow);
        if (matByName.mat_crab_chitin) matByName.mat_crab_chitin.color.set(p.chitin);
        if (matByName.mat_crab_belly) matByName.mat_crab_belly.color.set(p.belly);
        if (matByName.mat_spiral_shell) matByName.mat_spiral_shell.color.set(p.shell);
        if (matByName.mat_shell_rib) matByName.mat_shell_rib.color.set(p.shellRib);
        if (matByName.mat_castle_stone) matByName.mat_castle_stone.color.set(p.stone);
        if (matByName.mat_castle_stone_dark) matByName.mat_castle_stone_dark.color.set(p.stoneDark);
        if (matByName.mat_roof_slate) matByName.mat_roof_slate.color.set(p.roof);
        if (matByName.mat_fortress_wood) matByName.mat_fortress_wood.color.set(p.wood);
        if (matByName.mat_brass_trim) matByName.mat_brass_trim.color.set(p.brass);
        if (matByName.mat_dark_iron) matByName.mat_dark_iron.color.set(p.iron);
        if (matByName.mat_banner_cloth) matByName.mat_banner_cloth.color.set(bHex);
        if (matByName.mat_fortress_glow) {
            matByName.mat_fortress_glow.color.set(gHex);
            setDayEmissive(matByName.mat_fortress_glow, gHex, 0.25);
            setNightEmissive(matByName.mat_fortress_glow, gHex, 1.45);
        }
    });

    // ---- 1. Living Hermit Crab Cephalothorax & Head ----
    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-12, 14], y: [-25, 25], z: [-10, 10] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.bodyLen, L.chestRx, L.chestRy, 0.92, 0.88, 0.03 * S, {
        proportionMode: 'chibi_steed', dorsalRidge: 0.06, sternalKeel: 0.08, bellyFlat: 0.16
    });
    const torsoMesh = markNamedPart(makeMesh('crab_cephalothorax', torsoSpec.makeTorsoGeo({ tubularSeg: 14, radialSeg: 14 }), matChitin));
    bodyPivot.add(torsoMesh);

    const sFront = torsoSpec.evalAtZ(L.frontZ);
    const sMid = torsoSpec.evalAtZ(0);
    const sRear = torsoSpec.evalAtZ(L.rearZ);

    // Armored dorsal chitin ridge plates & warm ventral sternites
    for (let i = 0; i < 3; i++) {
        const zPlate = (0.34 - i * 0.22) * S;
        const sl = torsoSpec.evalAtZ(zPlate);
        const plateGeo = makeCurvedPatch(sl.rx * 1.45, 0.20 * S, 0.032 * S, 1.35, 0.25, { segX: 6, segY: 3, oval: 0.35 });
        const plateMesh = makeMesh(`carapace_plate_${i}`, plateGeo, matChitin);
        plateMesh.position.set(0, sl.topY - 0.01 * S, zPlate);
        plateMesh.rotation.set(-Math.PI * 0.5 + 0.08, 0, 0);
        bodyPivot.add(plateMesh);
        plateGeo.dispose();

        const bellyGeo = makeCurvedPatch(sl.rx * 1.25, 0.18 * S, 0.022 * S, 0.95, 0.15, { segX: 6, segY: 3, oval: 0.3 });
        const bellyMesh = makeMesh(`ventral_sternite_${i}`, bellyGeo, matBelly);
        bellyMesh.position.set(0, sl.botY + 0.015 * S, zPlate);
        bellyMesh.rotation.set(Math.PI * 0.5, 0, 0);
        bodyPivot.add(bellyMesh);
        bellyGeo.dispose();
    }

    // Head pivot, rostrum brow, eyestalks & antennae
    const headPivot = markNamedPart(makeBonePivot('head_pivot', bodyPivot, [0, sFront.cy + 0.04 * S, L.halfL * 0.78], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-18, 22], y: [-28, 28], z: [-12, 12] }
    }));
    const headSpec = {
        headProfile: 'arthropod_insect', headLen: L.headLen,
        craniumW: 0.36 * S, craniumH: 0.20 * S, snoutW: 0.22 * S, snoutH: 0.12 * S, snoutDrop: 0.02 * S
    };
    const headMesh = markNamedPart(makeMesh('crab_head_rostrum', makeCreatureHeadLoft(headSpec), matChitin));
    headPivot.add(headMesh);
    buildCreatureFacialFeatures(headSpec, headMesh, headPivot, { skin: matChitin, trim: matBelly }, {
        archetypeRole: 'arthropod_insect', skipEyes: true, skipNose: true, hasArticulatedJaw: false
    });

    // Twin Chunky Mandible Plates
    for (const [idx, sgn] of [1, -1].entries()) {
        const tag = idx === 0 ? 'l' : 'r';
        const mandGeo = makeRoundedBox(0.085 * S, 0.09 * S, 0.09 * S, 0.024 * S, 1, 2.3);
        const mand = makeMesh(`crab_mandible_${tag}`, mandGeo, matBelly);
        mand.position.set(sgn * 0.068 * S, -0.055 * S, L.headLen * 0.52);
        mand.rotation.set(0.18, sgn * -0.22, sgn * 0.14);
        headPivot.add(mand);
        mandGeo.dispose();
    }

    // Twin Articulated Eyestalks with Glossy Vinyl Eyes + Swept Feelers
    for (const [idx, sgn] of [1, -1].entries()) {
        const tag = idx === 0 ? 'l' : 'r';
        const esPivot = markNamedPart(mountPivotAtLocal(`eyestalk_${tag}_pivot`, headPivot, [sgn * 0.105 * S, 0.075 * S, L.headLen * 0.40], {
            role: 'eyestalk_bob', order: 'YXZ', axes: ['x', 'y', 'z'],
            limitsDeg: { x: [-25, 30], y: [-35, 35], z: [-25, 25] }
        }));
        const stalkGeo = makeTaperedTube(
            [[0, -0.015 * S, 0], [sgn * 0.02 * S, 0.085 * S, 0.03 * S], [sgn * 0.035 * S, 0.165 * S, 0.055 * S]],
            [0.036 * S, 0.028 * S, 0.038 * S], 8, 8
        );
        esPivot.add(makeMesh(`eyestalk_stem_${tag}`, stalkGeo, matChitin));
        stalkGeo.dispose();

        const eyeRes = buildStylizedEye(`crab_eye_${tag}`, {
            radius: 0.052 * S, irisColor: pal.iris, scleraColor: '#FFF6E5',
            pupilShape: 'round', highlightStyle: 'anime_dual', showLash: false, showEyelid: true,
            eyelidColor: pal.chitin, skinMat: matChitin
        });
        eyeRes.group.position.set(sgn * 0.035 * S, 0.178 * S, 0.068 * S);
        eyeRes.group.rotation.set(-0.08, sgn * 0.16, 0);
        esPivot.add(eyeRes.group);

        const antGeo = makeTaperedTube(
            [[sgn * 0.11 * S, 0.01 * S, L.headLen * 0.50], [sgn * 0.24 * S, 0.07 * S, L.headLen * 0.92], [sgn * 0.36 * S, 0.18 * S, L.headLen * 1.18]],
            [0.018 * S, 0.011 * S, 0.005 * S], 10, 6
        );
        headPivot.add(makeMesh(`crab_antenna_${tag}`, antGeo, matBelly));
        antGeo.dispose();
    }

    // ---- 2. Asymmetric Giant Crusher (Right) & Cutter (Left) Claws ----
    for (const [idx, sgn] of [1, -1].entries()) {
        const tag = idx === 0 ? 'l' : 'r';
        const isCrusher = tag === 'r';
        const cScale = isCrusher ? 1.24 : 0.94;
        const clawPivot = markNamedPart(mountPivotAtLocal(`claw_${tag}_pivot`, bodyPivot, [sgn * (sFront.rx * 0.88), sFront.cy - 0.04 * S, L.frontZ + 0.12 * S], {
            role: 'claw_arm', order: 'YXZ', axes: ['x', 'y', 'z'],
            limitsDeg: { x: [-35, 25], y: [-35, 35], z: [-25, 25] }
        }));
        const raisePitch = -0.18 - clawPose * 0.28;
        const guardYaw = sgn * (-0.34 + clawPose * 0.14);
        const clawOffset = makeOffsetGroup(clawPivot, `claw_${tag}_offset`, { rot: [raisePitch, guardYaw, 0], pos: [0, 0, 0] });

        // Upper Merus & Carpus Arm Segments
        const armGeo = makeTaperedTube(
            [[0, 0, -0.02 * S], [sgn * 0.18 * S * cScale, -0.04 * S, 0.22 * S * cScale], [sgn * 0.10 * S * cScale, -0.02 * S, 0.44 * S * cScale]],
            [0.095 * S * cScale, 0.088 * S * cScale, 0.105 * S * cScale], 10, 10
        );
        clawOffset.add(makeMesh(`claw_arm_${tag}`, armGeo, matChitin));
        armGeo.dispose();

        // Sculpted Plump Propodus Palm
        const palmPos = [sgn * 0.08 * S * cScale, -0.01 * S, 0.58 * S * cScale];
        const palmGeo = makeSmoothBlob(0.165 * S * cScale, { wSeg: 12, hSeg: 10, amp: 0.04, freq: 2.2, scaleX: 0.95, scaleY: 0.82, scaleZ: 1.32, seed: 11 + idx * 7 });
        const palmMesh = markNamedPart(makeMesh(`claw_palm_${tag}`, palmGeo, matChitin));
        palmMesh.position.set(...palmPos);
        clawOffset.add(palmMesh);
        palmGeo.dispose();

        // Fixed Lower Claw Finger
        const lowerFingerGeo = makeTaperedTube(
            [
                [palmPos[0], palmPos[1] - 0.055 * S * cScale, palmPos[2] + 0.12 * S * cScale],
                [palmPos[0] - sgn * 0.04 * S * cScale, palmPos[1] - 0.065 * S * cScale, palmPos[2] + 0.30 * S * cScale],
                [palmPos[0] - sgn * 0.10 * S * cScale, palmPos[1] - 0.02 * S * cScale, palmPos[2] + 0.42 * S * cScale]
            ],
            [0.062 * S * cScale, 0.046 * S * cScale, 0.016 * S * cScale], 10, 8
        );
        clawOffset.add(makeMesh(`claw_fixed_finger_${tag}`, lowerFingerGeo, matBelly));
        lowerFingerGeo.dispose();

        // Hinged Upper Movable Dactyl Pincer
        const pincerPivot = markNamedPart(mountPivotAtLocal(`pincer_${tag}_pivot`, clawOffset, [palmPos[0], palmPos[1] + 0.045 * S * cScale, palmPos[2] + 0.12 * S * cScale], {
            role: 'pincer_snap', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-42, 8] }
        }));
        const pincerOpenRad = -0.10 - clawPose * 0.48;
        const pincerOffset = makeOffsetGroup(pincerPivot, `pincer_${tag}_offset`, { rot: [pincerOpenRad, 0, 0], pos: [0, 0, 0] });
        const upperFingerGeo = makeTaperedTube(
            [
                [0, 0, -0.02 * S],
                [-sgn * 0.035 * S * cScale, 0.045 * S * cScale, 0.18 * S * cScale],
                [-sgn * 0.095 * S * cScale, -0.035 * S * cScale, 0.31 * S * cScale]
            ],
            [0.056 * S * cScale, 0.044 * S * cScale, 0.015 * S * cScale], 10, 8
        );
        pincerOffset.add(makeMesh(`claw_dactyl_${tag}`, upperFingerGeo, matChitin));
        upperFingerGeo.dispose();

        // Tier 3 Heavy Brass Claw Armor Guard on Crusher & Cutter
        if (fortressTier >= 3) {
            const guardGeo = makeCurvedPatch(0.24 * S * cScale, 0.28 * S * cScale, 0.026 * S, 1.8, 0.6, { segX: 6, segY: 4, oval: 0.4 });
            const guardMesh = makeMesh(`claw_armor_${tag}`, guardGeo, matBrass);
            guardMesh.position.set(palmPos[0] + sgn * 0.04 * S * cScale, palmPos[1] + 0.115 * S * cScale, palmPos[2]);
            guardMesh.rotation.set(-Math.PI * 0.46, 0, -sgn * 0.24);
            clawOffset.add(guardMesh);
            guardGeo.dispose();
        }
    }

    // ---- 3. Quadruped Articulated Walking Legs (Zero-Slip Planted on y = 0) ----
    const deg = Math.PI / 180;
    const legSpecs = [];
    for (const [prefix, isFront, zPos] of [['f', true, L.frontZ], ['r', false, L.rearZ]]) {
        const restX = isFront ? 10 : -18;
        const lowerX = isFront ? -14 : 38;
        const ankleX = isFront ? -4 : -20;
        const splayZDeg = isFront ? 18 : 16;
        const a1 = restX * deg, a2 = (restX + lowerX) * deg, a3 = (restX + lowerX + ankleX) * deg;
        const cosSum = Math.cos(a1) * 0.42 + Math.cos(a2) * 0.36 + Math.cos(a3) * 0.22;
        const cosZ = Math.cos(splayZDeg * deg);
        const sLeg = torsoSpec.evalAtZ(zPos);
        const originY = sLeg.cy - sLeg.ry * 0.18;
        const totalDrop = (L.hipY + originY - 0.055 * S) / Math.max(0.55, cosSum * cosZ);
        legSpecs.push({ prefix, totalDrop });

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, matChitin, {
                digitigrade: true,
                upperLen: totalDrop * 0.42,
                lowerLen: totalDrop * 0.36,
                tarsusLen: totalDrop * 0.22,
                rTop: 0.095 * S,
                rJoint: 0.068 * S,
                rEnd: 0.048 * S,
                radialSeg: 10,
                rings: 10,
                profile: 'anatomical_leg',
                isLeg: true,
                chubbyFlare: 0.18,
                origin: [sgn * (sLeg.rx * 0.80), originY, zPos],
                restAngleXDeg: restX,
                restAngleZDeg: sgn * splayZDeg,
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

            const foot = makeSculptedPawOrHoof(`crab_foot_${prefix}${side}`, 'reptile_talon', {
                primary: matChitin, claw: matBelly, pad: matStoneDark
            }, { scale: S * 0.92 });
            foot.position.set(...leg.footLocalPos);
            foot.rotation.set(...leg.footWorldFlatRot);
            leg.ankleBone.add(foot);

            if (fortressTier >= 3) {
                const greaveGeo = makeConformedLimbCuff(leg, {
                    segment: 'lower', yStartFrac: 0.15, yEndFrac: 0.82,
                    clearance: 0.014 * S, flareTop: 0.012 * S, flareBot: 0.008 * S, radialSeg: 10
                });
                leg.lowerAttachFrame.add(makeMesh(`leg_greave_${prefix}${side}`, greaveGeo, matBrass));
                greaveGeo.dispose();
            }
        }
    }

    // ---- 4. Colossal Spiral Conch Shell (Dextral Gastropod Loft + Ribs + Barnacles) ----
    const shellGroup = markNamedPart(K.makeGroup('spiral_shell_group'));
    bodyPivot.add(shellGroup);

    const shellPath = [
        [0.00 * S, L.shellBaseY + 0.04 * S, L.shellBaseZ + 0.34 * S],
        [0.02 * S, L.shellBaseY + 0.24 * S * shellHeight, L.shellBaseZ + 0.02 * S],
        [-0.08 * S, L.shellBaseY + 0.44 * S * shellHeight, L.shellBaseZ - 0.36 * S],
        [-0.24 * S, L.shellBaseY + 0.56 * S * shellHeight, L.shellBaseZ - 0.72 * S],
        [-0.42 * S, L.shellBaseY + 0.52 * S * shellHeight, L.shellBaseZ - 1.00 * S],
        [-0.56 * S, L.shellBaseY + 0.38 * S * shellHeight, L.shellBaseZ - 1.18 * S]
    ];
    const shellStations = [
        { t: 0.00, profile: 'circle', scaleX: L.rShell * 0.86, scaleY: L.rShell * 0.74 },
        { t: 0.22, profile: 'circle', scaleX: L.rShell * 1.06, scaleY: L.rShell * 0.94 },
        { t: 0.48, profile: 'circle', scaleX: L.rShell * 0.92, scaleY: L.rShell * 0.84 },
        { t: 0.72, profile: 'circle', scaleX: L.rShell * 0.62, scaleY: L.rShell * 0.56 },
        { t: 0.90, profile: 'circle', scaleX: L.rShell * 0.30, scaleY: L.rShell * 0.28 },
        { t: 1.00, profile: 'circle', scaleX: L.rShell * 0.06, scaleY: L.rShell * 0.06 }
    ];
    const shellGeo = makeLoftSurface(shellPath, shellStations, {
        tubularSeg: 24, radialSeg: 14, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true
    });
    const shellMesh = markNamedPart(makeMesh('giant_spiral_shell', shellGeo, matShell));
    shellGroup.add(shellMesh);
    shellGeo.dispose();

    // Thick Flared Shell Aperture Collar Lip framing the crab's back
    const lipPts = [];
    for (let i = 0; i <= 14; i++) {
        const ang = (i / 14) * Math.PI * 1.35 - Math.PI * 0.175;
        lipPts.push([
            Math.cos(ang) * L.rShell * 0.88,
            L.shellBaseY + 0.06 * S + Math.sin(ang) * L.rShell * 0.70,
            L.shellBaseZ + 0.34 * S + Math.sin(ang) * 0.05 * S
        ]);
    }
    const lipGeo = makeTaperedTube(lipPts, 0.068 * S, 16, 8);
    shellGroup.add(makeMesh('shell_aperture_lip', lipGeo, matShellRib));
    lipGeo.dispose();

    // Sculpted Spiral Ridge Flanges along the shell whorls (Back-3/4 & Top-Down detail)
    for (let r = 0; r < 5; r++) {
        const frac = 0.14 + r * 0.18;
        const ribPts = [];
        for (let k = 0; k <= 10; k++) {
            const ang = (k / 10) * Math.PI * 1.4 - Math.PI * 0.2;
            const idxF = frac * (shellPath.length - 1);
            const i0 = Math.min(shellPath.length - 2, Math.floor(idxF));
            const tLoc = idxF - i0;
            const cx = shellPath[i0][0] + (shellPath[i0 + 1][0] - shellPath[i0][0]) * tLoc;
            const cy = shellPath[i0][1] + (shellPath[i0 + 1][1] - shellPath[i0][1]) * tLoc;
            const cz = shellPath[i0][2] + (shellPath[i0 + 1][2] - shellPath[i0][2]) * tLoc;
            const radScale = (1.06 - frac * 0.78) * L.rShell;
            ribPts.push([cx + Math.cos(ang) * radScale, cy + Math.sin(ang) * radScale * 0.88, cz + Math.cos(ang) * 0.04 * S]);
        }
        const ribGeo = makeTaperedTube(ribPts, (0.042 - r * 0.005) * S, 12, 6);
        shellGroup.add(makeMesh(`shell_whorl_rib_${r}`, ribGeo, matShellRib));
        ribGeo.dispose();
    }

    // Organic Barnacle Clusters on Lower Shell Flanks & Rear Whorl
    const barnacleAnchors = [
        [0.52 * S, L.shellBaseY + 0.22 * S, L.shellBaseZ - 0.18 * S, 0.08 * S, 0.2, 0.0, -0.9],
        [-0.54 * S, L.shellBaseY + 0.28 * S, L.shellBaseZ - 0.28 * S, 0.095 * S, -0.1, 0.0, 0.95],
        [-0.36 * S, L.shellBaseY + 0.16 * S, L.shellBaseZ - 0.82 * S, 0.085 * S, -0.8, 0.2, 0.4],
        [0.34 * S, L.shellBaseY + 0.34 * S, L.shellBaseZ - 0.56 * S, 0.072 * S, -0.4, 0.0, -0.7]
    ];
    for (let b = 0; b < barnacleAnchors.length; b++) {
        const [bx, by, bz, br, rx, ry, rz] = barnacleAnchors[b];
        const bGeo = makeLatheProfile([[0, 0], [br, 0], [br * 0.82, br * 0.65], [br * 0.42, br * 0.95], [br * 0.22, br * 0.72], [0, br * 0.68]], 8);
        const bMesh = makeMesh(`shell_barnacle_${b}`, bGeo, matStoneDark);
        bMesh.position.set(bx, by, bz);
        bMesh.rotation.set(rx + (rand() - 0.5) * 0.08, ry, rz + (rand() - 0.5) * 0.08);
        shellGroup.add(bMesh);
        bGeo.dispose();
    }

    // ---- 5. Medieval Castle Fortress Embedded Into the Spiral Shell ----
    const castleGroup = markNamedPart(K.makeGroup('castle_fortress_group'));
    bodyPivot.add(castleGroup);

    const keepBaseY = L.wallY + L.wallH - 0.04 * S;
    const keepRoofBaseY = keepBaseY + L.keepH;

    if (fortressTier >= 1) {
        // Foundation Stone Plinth embedded deeply into shell dorsal crown
        const plinthGeo = makeLatheProfile([
            [0, -0.22 * S], [L.rWall * 1.12, -0.22 * S], [L.rWall * 1.06, 0.02 * S],
            [L.rWall * 0.98, 0.06 * S], [0, 0.06 * S]
        ], 12);
        const plinthMesh = markNamedPart(makeMesh('castle_plinth', plinthGeo, matStoneDark));
        plinthMesh.position.set(0, L.wallY, L.wallZ);
        castleGroup.add(plinthMesh);
        plinthGeo.dispose();

        // Curtain Wall Drum + Battlement Parapet Walk
        const wallGeo = makeLatheProfile([
            [0, 0], [L.rWall, 0], [L.rWall * 0.96, L.wallH * 0.82],
            [L.rWall * 1.05, L.wallH * 0.90], [L.rWall * 1.05, L.wallH], [0, L.wallH]
        ], 12);
        const wallMesh = markNamedPart(makeMesh('castle_curtain_wall', wallGeo, matStone));
        wallMesh.position.set(0, L.wallY + 0.04 * S, L.wallZ);
        castleGroup.add(wallMesh);
        wallGeo.dispose();

        // Curtain Wall Crenellated Merlons (skip front gatehouse arc)
        const merlonCount = 10;
        const mGeo = makeRoundedBox(0.13 * S, 0.11 * S, 0.095 * S, 0.016 * S, 1, 2.2);
        for (let i = 0; i < merlonCount; i++) {
            const ang = (i / merlonCount) * Math.PI * 2;
            const mz = Math.cos(ang);
            if (mz > 0.78) continue;
            const mx = Math.sin(ang) * (L.rWall * 0.96);
            const mMesh = makeMesh(`curtain_merlon_${i}`, mGeo, matStone);
            mMesh.position.set(mx, L.wallY + L.wallH + 0.08 * S, L.wallZ + mz * (L.rWall * 0.96));
            mMesh.rotation.set(0, ang, 0);
            castleGroup.add(mMesh);
        }
        mGeo.dispose();

        // Front Gatehouse with Recessed Portcullis Alcove & Hinged Drawbridge
        const gateZ = L.wallZ + L.rWall * 0.86;
        const gateW = 0.44 * S;
        const gateH = L.wallH * 1.18;
        const gateD = 0.24 * S;
        const gateGeo = makeRecessedPanel(gateW, gateH, gateD, 0.068 * S, 0.10 * S, 0.018 * S, { face: '+z' });
        const gateMesh = markNamedPart(makeMesh('castle_gatehouse', gateGeo, matStone));
        gateMesh.position.set(0, L.wallY + gateH * 0.5 + 0.02 * S, gateZ);
        castleGroup.add(gateMesh);
        gateGeo.dispose();

        // Recessed Dark Gate Backing + Portcullis Iron Grate (stepped in Z to prevent Z-fighting)
        const gateBackGeo = makeRoundedBox(gateW - 0.14 * S, gateH - 0.14 * S, 0.02 * S, 0.005 * S, 1, 2.0);
        const gateBack = makeMesh('gatehouse_interior_back', gateBackGeo, matStoneDark);
        gateBack.position.set(0, L.wallY + gateH * 0.5 + 0.02 * S, gateZ + gateD * 0.5 - 0.095 * S);
        castleGroup.add(gateBack);
        gateBackGeo.dispose();

        const vBarGeo = makeRoundedBox(0.018 * S, gateH - 0.15 * S, 0.018 * S, 0.004 * S, 1, 2.0);
        for (let b = -2; b <= 2; b++) {
            const vBar = makeMesh(`portcullis_vbar_${b + 2}`, vBarGeo, matIron);
            vBar.position.set(b * 0.055 * S, L.wallY + gateH * 0.5 + 0.02 * S, gateZ + gateD * 0.5 - 0.055 * S);
            castleGroup.add(vBar);
        }
        vBarGeo.dispose();
        const hBarGeo = makeRoundedBox(gateW - 0.15 * S, 0.018 * S, 0.016 * S, 0.004 * S, 1, 2.0);
        for (let r = 0; r < 3; r++) {
            const hBar = makeMesh(`portcullis_hbar_${r}`, hBarGeo, matIron);
            hBar.position.set(0, L.wallY + 0.14 * S + r * 0.09 * S, gateZ + gateD * 0.5 - 0.036 * S);
            castleGroup.add(hBar);
        }
        hBarGeo.dispose();

        // Hinged Wooden Drawbridge (Zeroed Pivot -> Offset Sink)
        const bridgePivot = markNamedPart(mountPivotAtLocal('drawbridge_pivot', bodyPivot, [0, L.wallY + 0.07 * S, gateZ + gateD * 0.5 - 0.01 * S], {
            role: 'drawbridge_hinge', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 85] }
        }));
        const bridgeOffset = makeOffsetGroup(bridgePivot, 'drawbridge_offset', { rot: [0.38, 0, 0], pos: [0, 0, 0] });
        const bridgeGeo = makeRoundedBox(gateW - 0.16 * S, 0.036 * S, 0.24 * S, 0.008 * S, 1, 2.1);
        const bridgeMesh = makeMesh('drawbridge_plank', bridgeGeo, matWood);
        bridgeMesh.position.set(0, 0, 0.12 * S);
        bridgeOffset.add(bridgeMesh);
        bridgeGeo.dispose();
        for (const sgn of [1, -1]) {
            const strapGeo = makeRoundedBox(0.026 * S, 0.044 * S, 0.21 * S, 0.005 * S, 1, 2.0);
            const strap = makeMesh(`drawbridge_iron_${sgn > 0 ? 'l' : 'r'}`, strapGeo, matIron);
            strap.position.set(sgn * (gateW * 0.24), 0, 0.115 * S);
            bridgeOffset.add(strap);
            strapGeo.dispose();
            makeStrutBetween(
                `drawbridge_chain_${sgn > 0 ? 'l' : 'r'}`,
                [sgn * (gateW * 0.30), L.wallY + gateH * 0.82, gateZ + gateD * 0.48],
                [sgn * (gateW * 0.28), L.wallY + 0.02 * S, gateZ + gateD * 0.5 + 0.19 * S],
                0.008 * S, matIron, { parent: castleGroup, embed: 0.01 * S, radialSeg: 6 }
            );
        }

        // Gatehouse Crown Gable + Heraldic Shield Decal
        const gableGeo = makeRoundedBox(gateW + 0.04 * S, 0.16 * S, gateD + 0.04 * S, 0.02 * S, 1, 2.2);
        const gableMesh = makeMesh('gatehouse_gable', gableGeo, matStone);
        gableMesh.position.set(0, L.wallY + gateH + 0.08 * S, gateZ);
        castleGroup.add(gableMesh);
        gableGeo.dispose();
        if (fortressTier >= 2) {
            mountSurfaceDecal('gatehouse_heraldry_decal', gableMesh, matHeraldry, [0.15 * S, 0.14 * S], {
                face: '+z', surfaceOffset: 0.005, conformToSurface: 'auto'
            });
        }

        // Central Keep Tower + Glowing Windows + Conical Slate Roof
        const keepGeo = makeLatheProfile([
            [0, 0], [L.rKeep * 1.08, 0], [L.rKeep, L.keepH * 0.14],
            [L.rKeep * 0.94, L.keepH * 0.80], [L.rKeep * 1.10, L.keepH * 0.88],
            [L.rKeep * 1.10, L.keepH], [0, L.keepH]
        ], 12);
        const keepMesh = markNamedPart(makeMesh('castle_central_keep', keepGeo, matStone));
        keepMesh.position.set(0, keepBaseY, L.wallZ - 0.04 * S);
        castleGroup.add(keepMesh);
        keepGeo.dispose();

        // Keep Glowing Arched Windows (4 cardinal directions for 4-view readability)
        const winFrameGeo = makeRoundedBox(0.085 * S, 0.14 * S, 0.04 * S, 0.014 * S, 1, 2.2);
        const winPaneGeo = makeRoundedBox(0.056 * S, 0.105 * S, 0.025 * S, 0.008 * S, 1, 2.0);
        for (let w = 0; w < 4; w++) {
            const wAng = w * Math.PI * 0.5;
            const wx = Math.sin(wAng) * (L.rKeep * 0.96);
            const wz = L.wallZ - 0.04 * S + Math.cos(wAng) * (L.rKeep * 0.96);
            const wy = keepBaseY + L.keepH * 0.56;
            const wf = makeMesh(`keep_window_frame_${w}`, winFrameGeo, matStoneDark);
            wf.position.set(wx, wy, wz);
            wf.rotation.set(0, wAng, 0);
            castleGroup.add(wf);
            const wp = makeMesh(`keep_window_glow_${w}`, winPaneGeo, matGlow);
            wp.position.set(Math.sin(wAng) * (L.rKeep * 0.985), wy, L.wallZ - 0.04 * S + Math.cos(wAng) * (L.rKeep * 0.985));
            wp.rotation.set(0, wAng, 0);
            castleGroup.add(wp);
        }
        winFrameGeo.dispose();
        winPaneGeo.dispose();

        // Keep Conical Roof (shifted up if Tier 3 adds a Crown Belfry Beacon)
        const roofStartY = fortressTier >= 3 ? keepRoofBaseY + 0.24 * S : keepRoofBaseY - 0.02 * S;
        const keepRoofH = (fortressTier >= 3 ? 0.52 : 0.44) * S * shellHeight;
        const keepRoofGeo = makeLatheProfile([
            [0, 0], [L.rKeep * 1.28, 0], [L.rKeep * 1.18, keepRoofH * 0.14],
            [L.rKeep * 0.62, keepRoofH * 0.56], [L.rKeep * 0.14, keepRoofH * 0.92], [0, keepRoofH]
        ], 14);
        const keepRoofMesh = markNamedPart(makeMesh('castle_keep_roof', keepRoofGeo, matRoof));
        keepRoofMesh.position.set(0, roofStartY, L.wallZ - 0.04 * S);
        castleGroup.add(keepRoofMesh);
        keepRoofGeo.dispose();

        const finialGeo = makeLatheProfile([
            [0, 0], [0.036 * S, 0], [0.048 * S, 0.05 * S], [0.018 * S, 0.14 * S], [0, 0.22 * S]
        ], 8);
        const finialMesh = makeMesh('keep_roof_finial', finialGeo, matBrass);
        finialMesh.position.set(0, roofStartY + keepRoofH - 0.02 * S, L.wallZ - 0.04 * S);
        castleGroup.add(finialMesh);
        finialGeo.dispose();
    }

    // ---- 6. Tier 2: Twin Watchtowers, Hanging Lanterns, Asymmetric Banner Mast & Hoist ----
    if (fortressTier >= 2) {
        const tGeo = makeLatheProfile([
            [0, -0.14 * S], [L.rTower * 0.92, -0.14 * S], [L.rTower, 0.06 * S],
            [L.rTower * 0.96, L.towerH * 0.80], [L.rTower * 1.14, L.towerH * 0.90],
            [L.rTower * 1.14, L.towerH], [0, L.towerH]
        ], 10);
        const tRoofGeo = makeLatheProfile([
            [0, 0], [L.rTower * 1.32, 0], [L.rTower * 0.68, L.towerH * 0.42], [0, L.towerH * 0.72]
        ], 10);
        const tWinGeo = makeRoundedBox(0.042 * S, 0.088 * S, 0.03 * S, 0.008 * S, 1, 2.0);

        for (const [idx, sgn] of [1, -1].entries()) {
            const tag = idx === 0 ? 'l' : 'r';
            const tx = sgn * (L.rWall * 0.82);
            const ty = L.wallY + 0.12 * S;
            const tz = L.wallZ - 0.10 * S;
            const tMesh = markNamedPart(makeMesh(`watchtower_${tag}`, tGeo, matStone));
            tMesh.position.set(tx, ty, tz);
            castleGroup.add(tMesh);

            const tRoof = makeMesh(`watchtower_roof_${tag}`, tRoofGeo, matRoof);
            tRoof.position.set(tx, ty + L.towerH - 0.015 * S, tz);
            castleGroup.add(tRoof);

            const tWin = makeMesh(`watchtower_window_${tag}`, tWinGeo, matGlow);
            tWin.position.set(tx + sgn * 0.04 * S, ty + L.towerH * 0.58, tz + L.rTower * 0.95);
            tWin.rotation.set(0, sgn * 0.35, 0);
            castleGroup.add(tWin);

            // Hanging Gatehouse Lanterns
            const lanX = sgn * 0.25 * S;
            const lanY = L.wallY + L.wallH * 0.88;
            const lanZ = L.wallZ + L.rWall * 0.86 + 0.18 * S;
            makeStrutBetween(
                `lantern_bracket_${tag}`,
                [lanX - sgn * 0.04 * S, lanY + 0.05 * S, lanZ - 0.08 * S],
                [lanX, lanY + 0.05 * S, lanZ],
                0.011 * S, matIron, { parent: castleGroup, embed: 0.01 * S, radialSeg: 6 }
            );
            const lanCoreGeo = makeRoundedBox(0.052 * S, 0.075 * S, 0.052 * S, 0.012 * S, 1, 2.2);
            const lanCore = makeMesh(`gate_lantern_${tag}`, lanCoreGeo, matGlow);
            lanCore.position.set(lanX, lanY, lanZ);
            castleGroup.add(lanCore);
            lanCoreGeo.dispose();
            const lanCapGeo = makeLatheProfile([[0, 0], [0.045 * S, 0], [0.018 * S, 0.036 * S], [0, 0.045 * S]], 8);
            const lanCap = makeMesh(`gate_lantern_cap_${tag}`, lanCapGeo, matBrass);
            lanCap.position.set(lanX, lanY + 0.036 * S, lanZ);
            castleGroup.add(lanCap);
            lanCapGeo.dispose();
        }
        tGeo.dispose();
        tRoofGeo.dispose();
        tWinGeo.dispose();

        // Hero Asymmetry 1 (Left +X): Tall Fortress Banner Pole & Waving Pennant
        const mastX = L.rWall * 0.56;
        const mastY = L.wallY + L.wallH;
        const mastZ = L.wallZ + L.rWall * 0.52;
        makeStrutBetween('fortress_flagpole', [mastX, mastY - 0.08 * S, mastZ], [mastX, mastY + 0.62 * S, mastZ], 0.018 * S, matWood, { parent: castleGroup, embed: 0.01 * S, radialSeg: 8 });
        const flagGeo = makeSubdividedSheet(0.36 * S, 0.20 * S, 0.010 * S, {
            segX: 8, segY: 4, topWidthRatio: 1.0, bottomWidthRatio: 0.45, curveZ: -0.05 * S, pleatAmp: 0.022 * S, pleatCount: 2, centered: false
        });
        const flagMesh = markNamedPart(makeMesh('fortress_banner_flag', flagGeo, matBanner));
        flagMesh.position.set(mastX + 0.01 * S, mastY + 0.58 * S, mastZ);
        flagMesh.rotation.set(0, -Math.PI * 0.38, -Math.PI * 0.5);
        flagMesh.receiveShadow = false;
        castleGroup.add(flagMesh);
        flagGeo.dispose();

        // Hero Asymmetry 2 (Right -X): Wooden Fortress Supply Winch & Hanging Barrel
        const hoistX = -L.rWall * 0.72;
        const hoistY = L.wallY + L.wallH + 0.02 * S;
        const hoistZ = L.wallZ + L.rWall * 0.42;
        makeStrutBetween('hoist_post', [hoistX, hoistY - 0.08 * S, hoistZ], [hoistX, hoistY + 0.30 * S, hoistZ], 0.024 * S, matWood, { parent: castleGroup, embed: 0.01 * S, radialSeg: 8 });
        makeStrutBetween('hoist_boom', [hoistX, hoistY + 0.27 * S, hoistZ], [hoistX - 0.22 * S, hoistY + 0.34 * S, hoistZ + 0.14 * S], 0.020 * S, matWood, { parent: castleGroup, embed: 0.01 * S, radialSeg: 8 });
        makeStrutBetween('hoist_rope', [hoistX - 0.20 * S, hoistY + 0.33 * S, hoistZ + 0.12 * S], [hoistX - 0.20 * S, hoistY + 0.04 * S, hoistZ + 0.12 * S], 0.008 * S, matShellRib, { parent: castleGroup, embed: 0.01 * S, radialSeg: 6 });
        const barrelGeo = makeLatheProfile([[0, 0], [0.068 * S, 0], [0.085 * S, 0.09 * S], [0.068 * S, 0.18 * S], [0, 0.18 * S]], 10);
        const barrelMesh = makeMesh('hoist_supply_barrel', barrelGeo, matWood);
        barrelMesh.position.set(hoistX - 0.20 * S, hoistY - 0.12 * S, hoistZ + 0.12 * S);
        castleGroup.add(barrelMesh);
        barrelGeo.dispose();
    }

    // ---- 7. Tier 3: Crown Citadel Belfry Beacon (`core_pivot`) & Siege Cannons ----
    if (fortressTier >= 3) {
        const belfryY = keepRoofBaseY;
        const belfryZ = L.wallZ - 0.04 * S;
        for (let p = 0; p < 4; p++) {
            const pAng = p * Math.PI * 0.5 + Math.PI * 0.25;
            const px = Math.sin(pAng) * (L.rKeep * 0.72);
            const pz = belfryZ + Math.cos(pAng) * (L.rKeep * 0.72);
            makeStrutBetween(`belfry_pillar_${p}`, [px, belfryY - 0.02 * S, pz], [px, belfryY + 0.26 * S, pz], 0.028 * S, matStone, { parent: castleGroup, embed: 0.01 * S, radialSeg: 8 });
        }
        const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', bodyPivot, [0, belfryY + 0.12 * S, belfryZ], {
            role: 'energy_core', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.015 * S, bobHz: 0.8 }
        }));
        const crystalGeo = makeLatheProfile([[0, -0.09 * S], [0.075 * S, 0], [0, 0.11 * S]], 6);
        corePivot.add(makeMesh('citadel_beacon_crystal', crystalGeo, matGlow));
        crystalGeo.dispose();

        // Twin Brass Siege Cannons mounted on the flanking battlements
        const cannonGeo = makeLatheProfile([
            [0, 0], [0.056 * S, 0], [0.048 * S, 0.12 * S], [0.040 * S, 0.26 * S],
            [0.052 * S, 0.29 * S], [0.032 * S, 0.30 * S], [0, 0.30 * S]
        ], 10);
        for (const [idx, sgn] of [1, -1].entries()) {
            const tag = idx === 0 ? 'l' : 'r';
            const cMesh = makeMesh(`fortress_cannon_${tag}`, cannonGeo, matBrass);
            cMesh.position.set(sgn * (L.rWall * 0.62), L.wallY + L.wallH + 0.07 * S, L.wallZ + L.rWall * 0.68);
            cMesh.rotation.set(Math.PI * 0.44, sgn * 0.24, 0);
            castleGroup.add(cMesh);
        }
        cannonGeo.dispose();
    }

    // ---- 8. Sockets & Analytical Physics Colliders ----
    const riderSeatY = fortressTier >= 1 ? (L.wallY + L.wallH + 0.06 * S) : (L.shellBaseY + L.rShell * 0.92 * shellHeight);
    const riderSeatZ = fortressTier >= 1 ? (L.wallZ + L.rWall * 0.36) : (L.shellBaseZ - 0.10 * S);
    addSocket('rider_seat', bodyPivot, [0, riderSeatY, riderSeatZ], [0, 0, 0], { accepts: ['character_rider'] });
    addSocket('head_top', headPivot, [0, 0.14 * S, L.headLen * 0.32], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', headPivot, [0, -0.05 * S, L.headLen * 0.78], [0, 0, 0], { accepts: ['vfx_breath'] });
    if (fortressTier >= 2) {
        addSocket('familiar_perch', bodyPivot, [-L.rWall * 0.82, L.wallY + 0.12 * S + L.towerH * 1.70, L.wallZ - 0.10 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    }

    addAutoCollider(torsoMesh, { name: 'col_crab_body', type: 'capsule', parentNode: bodyPivot, layer: 'creature', axis: 'z', pad: 0.04 * S });
    addCollider({
        name: 'col_castle_shell',
        type: 'sphere',
        parentNode: bodyPivot,
        center: [-0.08 * S, L.shellBaseY + 0.56 * S * shellHeight, L.shellBaseZ - 0.34 * S],
        radius: (fortressTier >= 1 ? 0.82 : 0.66) * S * Math.max(1.0, shellHeight * 0.92),
        layer: 'creature'
    });

    const frontLegLen = legSpecs[0] ? legSpecs[0].totalDrop : (L.hipY - 0.05 * S);
    const rearLegLen = legSpecs[1] ? legSpecs[1].totalDrop : (L.hipY - 0.05 * S);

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