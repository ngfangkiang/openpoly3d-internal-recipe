// Asset: plague_rat_king | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Vinyl-Chibi Plague Rat King boss humanoid (biped_humanoid, hybrid skinned limbs + tail + jaw)

export const meta = {
    id: 'plague_rat_king',
    name: 'Plague Rat King',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.54, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs', 'boss_monster'],
    sceneTags: ['character', 'monster', 'beastkin', 'rat', 'plague', 'king', 'boss', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'blight_vermin', options: ['blight_vermin', 'sewer_alchemist', 'ash_sovereign'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.12, min: 0.94, max: 1.28, step: 0.06 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'jagged_crown', options: ['jagged_crown', 'plague_hood', 'bare_monarch'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Blight Sovereign', values: { colorway: 'blight_vermin', accentColor: '', buildWidth: 1.12, pauldronsTier: 2, headgearStyle: 'jagged_crown', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Sewer Scavenger', values: { colorway: 'sewer_alchemist', accentColor: '', buildWidth: 0.94, pauldronsTier: 1, headgearStyle: 'bare_monarch', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Plague Overlord', values: { colorway: 'blight_vermin', accentColor: '#A8FF2A', buildWidth: 1.28, pauldronsTier: 3, headgearStyle: 'jagged_crown', nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Bile Cultist', values: { colorway: 'sewer_alchemist', accentColor: '#39FF14', buildWidth: 1.06, pauldronsTier: 3, headgearStyle: 'plague_hood', nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Ash Hooded King', values: { colorway: 'ash_sovereign', accentColor: '#FF9E2C', buildWidth: 1.0, pauldronsTier: 2, headgearStyle: 'plague_hood', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['plague_censer_staff', 'vermin_buckler_shield', 'sewer_bile_cauldron', 'rat_king_throne'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, rand,
        makeGroup, makeOffsetGroup, makeMat, makeMesh, makeRoundedBox, makeCurvedPatch,
        makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeHoodShell,
        bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint,
        mountPivotAtLocal, makeBonePivot, makeTorsoConformedStrap,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, buildStylizedEye, buildHumanoidFacialFeatures,
        buildStylizedHairstyle, makeSkinnedLimb, makeSkinnedTube, makeConformedLimbCuff,
        buildVinylMittenHand, buildStylizedBoot, makeCanvasDecal, mountSurfaceDecal,
        snapToSurface, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['blight_vermin', 'sewer_alchemist', 'ash_sovereign'], 'blight_vermin');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.94, 1.28, 1.12);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['jagged_crown', 'plague_hood', 'bare_monarch'], 'jagged_crown');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        blight_vermin: {
            fur: '#6A635C', skin: '#C9A197', robe: '#4F2B4D', leather: '#4B3626',
            iron: '#3E454D', brass: '#C99B42', bone: '#E6DFC8', bile: '#8CFF2E'
        },
        sewer_alchemist: {
            fur: '#585F55', skin: '#BFA099', robe: '#2F4F3E', leather: '#39322B',
            iron: '#363E42', brass: '#BFA054', bone: '#DDD8C2', bile: '#39FF14'
        },
        ash_sovereign: {
            fur: '#787470', skin: '#BD9B95', robe: '#5E2730', leather: '#3F2C23',
            iron: '#484D54', brass: '#D6A64E', bone: '#EBE5D3', bile: '#FF9E2C'
        }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.blight_vermin;
    const bileHex = resolveHex(accentColor, pal.bile);

    const L = strictLayout({
        S,
        headH: 0.42 * S,
        headRx: 0.22 * S,
        headRz: 0.204 * S,
        torsoH: 0.44 * S,
        torsoW: 0.34 * S * buildWidth,
        torsoD: 0.25 * S,
        hipY: 0.67 * S,
        torsoLocalY: 0.08 * S,
        chestLocalY: 0.18 * S,
        neckLocalY: 0.45 * S,
        shoulderLocalY: 0.37 * S,
        shoulderHalfW: 0.198 * S * buildWidth,
        upperArmLen: 0.22 * S,
        lowerArmLen: 0.215 * S,
        hipSpreadX: 0.098 * S * buildWidth,
        upperLegLen: 0.315 * S,
        lowerLegLen: 0.315 * S,
        soleH: 0.044 * S,
        backPackDepth: (pauldronsTier >= 3 ? 0.14 : (pauldronsTier === 2 ? 0.11 : 0.06)) * S
    });

    const matFur = makeMat('mat_rat_fur', 'organic_skin', { color: pal.fur, roughness: 0.58, metalness: 0.02, microKind: 'hide_wrinkle', aoBottom: 0.74 });
    const matSkin = makeMat('mat_rat_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matRobe = makeMat('mat_rat_robe', 'cloth_accent', { color: pal.robe, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_rat_leather', 'secondary_trim', { color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matIron = makeMat('mat_rat_iron', 'metal_hardware', { color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88 });
    const matBrass = makeMat('mat_rat_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, hdrClearcoat: 0.30 });
    const matBone = makeMat('mat_rat_bone', 'primary_surface', { color: pal.bone, roughness: 0.48, metalness: 0.02, microKind: 'horn_bone' });
    const matGlass = makeMat('mat_rat_glass', 'glass_clear', {
        color: '#C2F0CE', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
    });
    const matBile = makeMat('mat_rat_bile', 'emissive_core', {
        color: bileHex, roughness: 0.12, metalness: 0.10,
        emissive: bileHex, emissiveIntensity: nightMode ? 1.45 : 0.32,
        dayEmissive: bileHex, dayEmissiveIntensity: 0.32,
        nightEmissive: bileHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matSigil = makeCanvasDecal('mat_rat_sigil', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#2A1B2A';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = bileHex;
        const pts = [
            [w * 0.5, h * 0.28],
            [w * 0.30, h * 0.64],
            [w * 0.70, h * 0.64]
        ];
        for (const [cx, cy] of pts) {
            ctx.beginPath();
            ctx.arc(cx, cy, w * 0.11, 0, Math.PI * 2);
            ctx.fill();
        }
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = w * 0.035;
        ctx.beginPath();
        ctx.moveTo(pts[0][0], pts[0][1]);
        ctx.lineTo(pts[1][0], pts[1][1]);
        ctx.lineTo(pts[2][0], pts[2][1]);
        ctx.closePath();
        ctx.stroke();
    }, { size: 256, clipCircle: true, roughness: 0.38, metalness: 0.22, nightEmissive: bileHex, nightEmissiveIntensity: 0.55, nightUseAccent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.blight_vermin;
        const b = rHex(applied.accentColor, p.bile);
        if (matByName.mat_rat_fur) matByName.mat_rat_fur.color.set(p.fur);
        if (matByName.mat_rat_skin) matByName.mat_rat_skin.color.set(p.skin);
        if (matByName.mat_rat_robe) matByName.mat_rat_robe.color.set(p.robe);
        if (matByName.mat_rat_leather) matByName.mat_rat_leather.color.set(p.leather);
        if (matByName.mat_rat_iron) matByName.mat_rat_iron.color.set(p.iron);
        if (matByName.mat_rat_brass) matByName.mat_rat_brass.color.set(p.brass);
        if (matByName.mat_rat_bone) matByName.mat_rat_bone.color.set(p.bone);
        if (matByName.mat_rat_bile) {
            matByName.mat_rat_bile.color.set(b);
            setDayEmissive(matByName.mat_rat_bile, b, 0.32);
            setNightEmissive(matByName.mat_rat_bile, b, 1.45);
        }
        if (matByName.mat_rat_sigil) {
            setNightEmissive(matByName.mat_rat_sigil, b, 0.55);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({
        torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5
    });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.145 * S, Math.max(hipSlice.rz * 2, 0.21 * S), 0.044 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matLeather);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('char_torso', torsoSpec.makeTorsoGeo(), matFur));
    trunk.torsoPivot.add(torsoMesh);

    const tunicGeo = makeConformedGarmentShell(torsoSpec, 0.015 * S, L.torsoH * 0.94, {
        clearance: 0.014 * S, thickness: 0.016 * S, hemFlare: 0.026 * S, openFrontDeg: 26
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('rat_royal_tunic', tunicGeo, matRobe)));
    tunicGeo.dispose();

    const chestArmorGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.52, L.torsoH * 0.91, {
        isArmorPlate: true, clearance: 0.008 * S, thickness: 0.018 * S
    });
    const chestArmor = markNamedPart(makeMesh('rat_chest_cuirass', chestArmorGeo, matIron));
    chestArmor.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(chestArmor);
    chestArmorGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.055 * S, 0.145 * S, {
        overOuterGarment: true, thickness: 0.018 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('rat_waist_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.10 * S, 0, 0.004 * S);
    const buckleFrameGeo = makeRoundedBox(0.072 * S, 0.062 * S, 0.024 * S, 0.010 * S, 2, 2.4);
    const buckleFrame = makeMesh('rat_belt_buckle', buckleFrameGeo, matBrass);
    buckleFrame.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleFrame);
    buckleFrameGeo.dispose();

    const buckleGemGeo = makeSmoothBlob(0.018 * S, { wSeg: 10, hSeg: 8, amp: 0.06, scaleX: 1.1, scaleY: 0.9, scaleZ: 0.7 });
    const buckleGem = makeMesh('rat_buckle_gem', buckleGemGeo, matBile, false);
    buckleGem.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.012 * S);
    trunk.torsoPivot.add(buckleGem);
    buckleGemGeo.dispose();

    const tabardGeo = makeRoundedBox(0.135 * S, 0.22 * S, 0.024 * S, 0.008 * S, 2, 2.3, 0.84);
    const tabardMesh = markNamedPart(makeMesh('rat_front_tabard', tabardGeo, matRobe));
    tabardMesh.position.set(0, -0.08 * S, L.torsoD * 0.44);
    tabardMesh.rotation.set(-0.08, 0, 0);
    trunk.hipsPivot.add(tabardMesh);
    tabardGeo.dispose();

    mountSurfaceDecal('rat_tabard_sigil', tabardMesh, matSigil, [0.095 * S, 0.095 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.005, offsetUV: [0, 0.01 * S], parent: tabardMesh
    });

    const bandolierGeo = makeTorsoConformedStrap(
        torsoSpec,
        [L.torsoW * 0.34, L.torsoH * 0.88, 0.01 * S],
        [-L.torsoW * 0.38, 0.13 * S, 0.01 * S],
        { inBackMountSpace: false, clearance: 0.026 * S, strapWidth: 0.042 * S, strapThick: 0.013 * S }
    );
    const bandolier = markNamedPart(makeMesh('plague_bandolier', bandolierGeo, matLeather));
    trunk.torsoPivot.add(bandolier);
    bandolierGeo.dispose();

    const rVial = 0.019 * S;
    for (let i = 0; i < 2; i++) {
        const vy = (0.31 - i * 0.085) * S;
        const vang = (0.42 - i * 0.34);
        const vp = torsoSpec.evalOuterSurfaceAt(vy, vang, 0.028 * S);
        const vGroup = makeGroup(`chest_vial_${i + 1}`);
        vGroup.position.set(vp[0], vp[1], vp[2]);
        vGroup.rotation.set(0.12, vang * 0.65, -0.58 + (rand() - 0.5) * 0.08);
        const liquidGeo = new THREE.CylinderGeometry(rVial * 0.72, rVial * 0.72, 0.046 * S, 10);
        vGroup.add(makeMesh(`chest_vial_bile_${i + 1}`, liquidGeo, matBile, false));
        liquidGeo.dispose();
        const glassGeo = new THREE.CylinderGeometry(rVial, rVial * 0.94, 0.068 * S, 12);
        vGroup.add(makeMesh(`chest_vial_glass_${i + 1}`, glassGeo, matGlass, false));
        glassGeo.dispose();
        const capGeo = new THREE.CylinderGeometry(rVial * 0.78, rVial * 0.86, 0.018 * S, 10);
        const capMesh = makeMesh(`chest_vial_cap_${i + 1}`, capGeo, matBrass);
        capMesh.position.set(0, 0.040 * S, 0);
        vGroup.add(capMesh);
        capGeo.dispose();
        trunk.torsoPivot.add(vGroup);
    }

    const censerGroup = makeGroup('hip_censer_ornament');
    censerGroup.position.set(-L.torsoW * 0.52, -0.02 * S, 0.04 * S);
    censerGroup.rotation.set(0.08, 0, -0.18);
    const rOrb = 0.044 * S;
    const censerCoreGeo = makeSmoothBlob(rOrb * 0.72, { wSeg: 12, hSeg: 10, amp: 0.05 });
    censerGroup.add(makeMesh('hip_censer_core', censerCoreGeo, matBile, false));
    censerCoreGeo.dispose();
    const censerBandGeo = new THREE.TorusGeometry(rOrb * 0.95, 0.009 * S, 8, 16);
    const bandA = makeMesh('hip_censer_cage_a', censerBandGeo, matBrass);
    const bandB = makeMesh('hip_censer_cage_b', censerBandGeo, matBrass);
    bandB.rotation.set(0, Math.PI * 0.5, 0);
    censerGroup.add(bandA, bandB);
    censerBandGeo.dispose();
    const censerHookGeo = new THREE.CylinderGeometry(0.008 * S, 0.008 * S, 0.075 * S, 8);
    const censerHook = makeMesh('hip_censer_chain', censerHookGeo, matIron);
    censerHook.position.set(0, rOrb + 0.028 * S, 0);
    censerGroup.add(censerHook);
    censerHookGeo.dispose();
    trunk.hipsPivot.add(censerGroup);

    const collarPts = [
        [0.068 * S, 0.0],
        [0.128 * S, 0.012 * S],
        [0.135 * S, 0.048 * S],
        [0.098 * S, 0.074 * S],
        [0.064 * S, 0.066 * S],
        [0.068 * S, 0.0]
    ];
    const collarGeo = makeLatheProfile(collarPts, 18, [1.06, 1.0, 0.96], 35);
    const collarMesh = markNamedPart(makeMesh('royal_fur_collar', collarGeo, matRobe));
    collarMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.042 * S), 0);
    trunk.upperTorsoHost.add(collarMesh);
    collarGeo.dispose();

    const backPackHost = makeGroup('dorsal_plague_rig');
    backPackHost.position.set(0, trunk.toUpperTorsoY(L.torsoH * 0.58), -L.torsoD * 0.46);
    trunk.upperTorsoHost.add(backPackHost);

    const frameGeo = makeRoundedBox(0.22 * S, 0.22 * S, 0.065 * S, 0.018 * S, 2, 2.3);
    const frameMesh = markNamedPart(makeMesh('plague_pack_frame', frameGeo, matIron));
    frameMesh.position.set(0, 0, -0.02 * S);
    backPackHost.add(frameMesh);
    frameGeo.dispose();

    const corePivot = mountPivotAtLocal('core_pivot', backPackHost, [0, 0.01 * S, -0.055 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 14, spinAxis: 'y' }
    });
    const coreOrbGeo = makeSmoothBlob(0.044 * S, { wSeg: 14, hSeg: 10, amp: 0.07 });
    corePivot.add(markNamedPart(makeMesh('plague_reactor_core', coreOrbGeo, matBile, false)));
    coreOrbGeo.dispose();
    const coreRingGeo = new THREE.TorusGeometry(0.058 * S, 0.010 * S, 8, 18);
    corePivot.add(makeMesh('plague_reactor_ring', coreRingGeo, matBrass));
    coreRingGeo.dispose();

    if (pauldronsTier >= 2) {
        const rTank = 0.040 * S;
        const tankH = (pauldronsTier >= 3 ? 0.23 : 0.17) * S;
        for (const sgn of [-1, 1]) {
            const tx = sgn * 0.088 * S;
            const tz = -0.052 * S;
            const tankBileGeo = new THREE.CylinderGeometry(rTank * 0.72, rTank * 0.72, tankH * 0.72, 12);
            const tankBile = makeMesh(`dorsal_tank_bile_${sgn > 0 ? 'l' : 'r'}`, tankBileGeo, matBile, false);
            tankBile.position.set(tx, 0.01 * S, tz);
            backPackHost.add(tankBile);
            tankBileGeo.dispose();

            const tankGlassGeo = new THREE.CylinderGeometry(rTank, rTank, tankH, 14);
            const tankGlass = makeMesh(`dorsal_tank_glass_${sgn > 0 ? 'l' : 'r'}`, tankGlassGeo, matGlass, false);
            tankGlass.position.set(tx, 0.01 * S, tz);
            backPackHost.add(tankGlass);
            tankGlassGeo.dispose();

            const endCapGeo = new THREE.CylinderGeometry(rTank * 1.12, rTank * 1.12, 0.026 * S, 14);
            const topCap = makeMesh(`dorsal_tank_cap_top_${sgn > 0 ? 'l' : 'r'}`, endCapGeo, matBrass);
            topCap.position.set(tx, 0.01 * S + tankH * 0.5, tz);
            const botCap = makeMesh(`dorsal_tank_cap_bot_${sgn > 0 ? 'l' : 'r'}`, endCapGeo, matBrass);
            botCap.position.set(tx, 0.01 * S - tankH * 0.5, tz);
            backPackHost.add(topCap, botCap);
            endCapGeo.dispose();

            if (pauldronsTier >= 3) {
                const pipeGeo = makeTaperedTube([
                    [tx, 0.01 * S + tankH * 0.5, tz],
                    [tx * 1.15, 0.01 * S + tankH * 0.5 + 0.07 * S, tz - 0.02 * S],
                    [tx * 1.32, 0.01 * S + tankH * 0.5 + 0.10 * S, tz - 0.06 * S]
                ], [0.014 * S, 0.012 * S, 0.016 * S], 10, 8);
                backPackHost.add(makeMesh(`dorsal_vent_pipe_${sgn > 0 ? 'l' : 'r'}`, pipeGeo, matBrass));
                pipeGeo.dispose();
            }
        }
    }

    const neckGeo = new THREE.CylinderGeometry(0.056 * S, 0.064 * S, 0.115 * S, 12);
    const neckMesh = makeMesh('neck_column', neckGeo, matFur);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);
    neckGeo.dispose();

    const headMesh = markNamedPart(makeMesh('char_head', makeVinylHead(L.headH, 20), matFur));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.068 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: bileHex, pupilShape: 'slit', highlightStyle: 'single',
            showLash: false, showEyelid: true, eyelidColor: pal.fur, skinMat: matFur
        });
        snapToSurface(eyeObj.group, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -2, normalOffset: -rEye * 0.22
        });
    }

    const faceRes = buildHumanoidFacialFeatures(
        headMesh,
        trunk.headPivot,
        { skin: matFur, nose: matSkin, lip: matSkin, teeth: matBone },
        { headH: L.headH, noseStyle: 'feral_snout', mouthStyle: 'tusked_jaw', accentColor: bileHex }
    );

    const snoutGeo = makeSmoothBlob(0.088 * S, { wSeg: 14, hSeg: 10, amp: 0.04, scaleX: 1.05, scaleY: 0.72, scaleZ: 1.48 });
    const snoutMesh = markNamedPart(makeMesh('rat_snout_muzzle', snoutGeo, matFur));
    snoutMesh.position.set(0, L.headH * 0.37, L.headRz * 0.88);
    trunk.headPivot.add(snoutMesh);
    snoutGeo.dispose();

    const noseTipGeo = makeSmoothBlob(0.032 * S, { wSeg: 12, hSeg: 10, amp: 0.05, scaleX: 1.18, scaleY: 0.85, scaleZ: 0.92 });
    const noseTip = makeMesh('rat_nose_tip', noseTipGeo, matSkin);
    noseTip.position.set(0, L.headH * 0.39, L.headRz * 1.44);
    trunk.headPivot.add(noseTip);
    noseTipGeo.dispose();

    for (const sgn of [-1, 1]) {
        const incisorGeo = makeRoundedBox(0.020 * S, 0.044 * S, 0.014 * S, 0.004 * S, 2, 2.2, 0.78);
        const incisor = makeMesh(`rat_incisor_${sgn > 0 ? 'l' : 'r'}`, incisorGeo, matBone);
        incisor.position.set(sgn * 0.015 * S, L.headH * 0.30, L.headRz * 1.24);
        incisor.rotation.set(0.14, 0, sgn * 0.06);
        trunk.headPivot.add(incisor);
        incisorGeo.dispose();

        for (let wIdx = 0; wIdx < 3; wIdx++) {
            const wy = L.headH * (0.375 - wIdx * 0.018);
            const wz = L.headRz * (1.22 - wIdx * 0.06);
            const wLen = (0.115 - wIdx * 0.012) * S;
            const wPts = [
                [sgn * 0.042 * S, wy, wz],
                [sgn * (0.042 * S + wLen * 0.55), wy + (0.010 - wIdx * 0.010) * S, wz + 0.015 * S],
                [sgn * (0.042 * S + wLen), wy - (0.006 + wIdx * 0.012) * S, wz - 0.012 * S]
            ];
            const wGeo = makeTaperedTube(wPts, [0.0042 * S, 0.0030 * S, 0.0014 * S], 6, 5);
            trunk.headPivot.add(makeMesh(`rat_whisker_${sgn > 0 ? 'l' : 'r'}_${wIdx + 1}`, wGeo, matBone, false));
            wGeo.dispose();
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earAz = headgearStyle === 'plague_hood' ? sgn * 84 : sgn * 72;
        const earAnchor = evalVinylHeadPoint(L.headH, earAz, 34, -0.018 * S);
        const earPivot = mountPivotAtLocal(
            `ear_${side}_pivot`,
            trunk.headPivot,
            [earAnchor[0], earAnchor[1] + L.headH * 0.46, earAnchor[2]],
            {
                role: 'ear_twitch', order: 'YXZ', axes: ['x', 'y', 'z'],
                limitsDeg: { x: [-20, 20], y: [-25, 25], z: [-25, 25] }
            }
        );
        const earOffset = makeOffsetGroup(earPivot, `ear_${side}_offset`, {
            rot: [0.10, sgn * 0.36, -sgn * 0.44],
            pos: [0, 0, 0]
        });
        const rEarW = 0.145 * S;
        const rEarH = 0.165 * S;
        const outerEarGeo = makeCurvedPatch(rEarW, rEarH, 0.022 * S, 3.2 / Math.max(0.05, rEarW), 2.4 / Math.max(0.05, rEarH), { oval: 0.92 });
        const outerEar = markNamedPart(makeMesh(`rat_ear_outer_${side}`, outerEarGeo, matFur));
        outerEar.position.set(sgn * rEarW * 0.38, rEarH * 0.36, 0);
        earOffset.add(outerEar);
        outerEarGeo.dispose();

        const innerEarGeo = makeCurvedPatch(rEarW * 0.68, rEarH * 0.70, 0.012 * S, 3.0 / Math.max(0.05, rEarW * 0.68), 2.2 / Math.max(0.05, rEarH * 0.70), { oval: 0.90 });
        const innerEar = makeMesh(`rat_ear_inner_${side}`, innerEarGeo, matSkin);
        innerEar.position.set(sgn * rEarW * 0.38, rEarH * 0.34, 0.014 * S);
        earOffset.add(innerEar);
        innerEarGeo.dispose();

        if (side === 'r') {
            const earRingGeo = new THREE.TorusGeometry(0.024 * S, 0.0055 * S, 8, 14);
            const earRing = makeMesh('rat_ear_ring_r', earRingGeo, matBrass);
            earRing.position.set(-rEarW * 0.76, rEarH * 0.24, 0.006 * S);
            earRing.rotation.set(0.2, Math.PI * 0.45, 0.1);
            earOffset.add(earRing);
            earRingGeo.dispose();
        }
    }

    if (headgearStyle === 'jagged_crown') {
        const crownGroup = makeGroup('rat_king_crown');
        crownGroup.position.set(0.014 * S, L.headH * 0.89, 0.010 * S);
        crownGroup.rotation.set(0.05, 0.09, -0.15);
        trunk.headPivot.add(crownGroup);

        const crownBandPts = [
            [0.105 * S, 0.0],
            [0.122 * S, 0.012 * S],
            [0.136 * S, 0.072 * S],
            [0.122 * S, 0.076 * S],
            [0.104 * S, 0.014 * S],
            [0.105 * S, 0.0]
        ];
        const crownBandGeo = bakeConvexEdgeHighlight(makeLatheProfile(crownBandPts, 18, [1.0, 1.0, 0.95], 28), 0.14);
        crownGroup.add(markNamedPart(makeMesh('crown_circlet', crownBandGeo, matBrass)));
        crownBandGeo.dispose();

        const spikeCount = 5;
        for (let i = 0; i < spikeCount; i++) {
            const ang = (i / spikeCount) * Math.PI * 2;
            const isFront = i === 0;
            const sH = (isFront ? 0.145 : (0.095 + (i % 2) * 0.028)) * S;
            const sW = (isFront ? 0.048 : 0.036) * S;
            const spikeGeo = bakeConvexEdgeHighlight(makeRoundedBox(sW, sH, 0.018 * S, 0.005 * S, 2, 2.2, 0.26), 0.14);
            const spike = makeMesh(`crown_spike_${i + 1}`, spikeGeo, matBrass);
            spike.position.set(Math.sin(ang) * 0.122 * S, 0.058 * S + sH * 0.42, Math.cos(ang) * 0.116 * S);
            spike.rotation.set(Math.cos(ang) * 0.14, ang, -Math.sin(ang) * 0.14);
            crownGroup.add(spike);
            spikeGeo.dispose();

            if (i === 0 || i === 1 || i === 4) {
                const gemGeo = makeSmoothBlob((isFront ? 0.022 : 0.015) * S, { wSeg: 10, hSeg: 8, amp: 0.05, scaleZ: 0.72 });
                const gem = makeMesh(`crown_gem_${i + 1}`, gemGeo, matBile, false);
                gem.position.set(Math.sin(ang) * 0.132 * S, 0.044 * S, Math.cos(ang) * 0.126 * S);
                crownGroup.add(gem);
                gemGeo.dispose();
            }
        }
    } else if (headgearStyle === 'plague_hood') {
        const hoodGeo = makeHoodShell(L.headH, {
            style: 'mage_deep', expand: 1.12, sideExpand: 1.14, backExpand: 1.16,
            faceOpenHalfWDeg: 62, browPeak: 0.08, browOverhang: 0.06, tailLength: 0.22 * S, tailDroop: 0.12 * S
        });
        const hoodMesh = markNamedPart(makeMesh('plague_hood_shell', hoodGeo, matRobe));
        hoodMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hoodMesh);
        hoodGeo.dispose();

        const browGeo = new THREE.TorusGeometry(0.155 * S, 0.014 * S, 8, 20, Math.PI * 1.15);
        const browBand = makeMesh('hood_brass_circlet', browGeo, matBrass);
        browBand.position.set(0, L.headH * 0.78, 0.095 * S);
        browBand.rotation.set(Math.PI * 0.42, 0, -Math.PI * 0.075);
        trunk.headPivot.add(browBand);
        browGeo.dispose();
    } else {
        const crest = buildStylizedHairstyle(L.headH, 'mohawk', matFur, { hasTail: true, claspMat: matBrass });
        crest.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(crest.group);
    }

    const tailPivot = makeBonePivot('tail_pivot', trunk.hipsPivot, [0, 0.02 * S, -L.torsoD * 0.40], {
        role: 'tail_base', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-25, 35], y: [-45, 45], z: [-20, 20] }
    });
    const tailPts = [
        [0, 0.0, 0.02 * S],
        [0.015 * S, -0.08 * S, -0.16 * S],
        [0.085 * S, -0.22 * S, -0.36 * S],
        [0.145 * S, -0.34 * S, -0.52 * S],
        [0.095 * S, -0.38 * S, -0.68 * S]
    ];
    const tailRadii = [0.048 * S, 0.036 * S, 0.026 * S, 0.017 * S, 0.008 * S];
    const tailRig = makeSkinnedTube('rat_tail', tailPts, tailRadii, matSkin, {
        boneCount: 3, bonePrefix: 'tail', parent: tailPivot, pinRoot: false, tubularSeg: 18, radialSeg: 8
    });
    for (let i = 0; i < tailRig.bones.length; i++) {
        registerJoint(tailRig.bones[i], {
            role: 'tail_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y', 'z'],
            limitsDeg: { x: [-20, 25], y: [-35, 35], z: [-15, 15] }
        });
    }
    const rTailRingA = 0.038 * S;
    const tailRingGeoA = new THREE.TorusGeometry(rTailRingA, 0.007 * S, 8, 14);
    const tailRingA = makeMesh('rat_tail_ring_1', tailRingGeoA, matBrass);
    tailRingA.position.set(0, 0, 0);
    tailRig.bones[1].add(tailRingA);
    tailRingGeoA.dispose();

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matRobe, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen,
            rTop: 0.060 * S, rJoint: 0.049 * S, rEnd: 0.043 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 22, lowerBendXDeg: -14,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`,
            parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const cuffGeo = makeConformedLimbCuff(arm, { clearance: 0.014 * S, flareTop: 0.011 * S, flareBot: 0.006 * S });
        arm.lowerAttachFrame.add(makeMesh(`bracer_${side}`, cuffGeo, matIron));
        cuffGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matSkin, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });

        for (let cIdx = -1; cIdx <= 1; cIdx++) {
            const clawGeo = makeRoundedBox(0.010 * S, 0.026 * S, 0.010 * S, 0.003 * S, 2, 2.2, 0.35);
            const claw = makeMesh(`hand_claw_${side}_${cIdx + 2}`, clawGeo, matBone);
            claw.position.set(mitten.gripLocalPos[0] + cIdx * 0.016 * S, mitten.gripLocalPos[1] - 0.032 * S, mitten.gripLocalPos[2] + 0.016 * S);
            claw.rotation.set(0.35, 0, 0);
            mitten.host.add(claw);
            clawGeo.dispose();
        }

        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier >= 2) {
            const pPivot = mountPivotAtLocal(
                `pauldron_${side}_pivot`,
                trunk.upperTorsoHost,
                [sgn * (L.shoulderHalfW - 0.014 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.038 * S), 0],
                {
                    role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                    limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
                }
            );
            const pW = 0.13 * S * (0.86 + pauldronsTier * 0.12);
            const pH = 0.145 * S;
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, pH, 0.024 * S, 2.8 / Math.max(0.05, pW), 1.4 / Math.max(0.05, pH), { oval: 0.76 }), 0.12);
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, matIron));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.40);
            pMesh.position.set(sgn * (pW * 0.34), 0.024 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const trimGeo = makeRoundedBox(pW * 0.86, 0.018 * S, 0.032 * S, 0.005 * S, 2, 2.2);
            const trimMesh = makeMesh(`pauldron_trim_${side}`, trimGeo, matBrass);
            trimMesh.position.set(sgn * (pW * 0.36), 0.044 * S, 0.042 * S);
            trimMesh.rotation.set(0, 0, -sgn * 0.34);
            pPivot.add(trimMesh);
            trimGeo.dispose();

            if (pauldronsTier >= 3) {
                for (const spkZ of [-0.032 * S, 0.032 * S]) {
                    const spkGeo = makeRoundedBox(0.024 * S, 0.075 * S, 0.024 * S, 0.006 * S, 2, 2.2, 0.22);
                    const spk = makeMesh(`pauldron_spike_${side}_${spkZ > 0 ? 'f' : 'b'}`, spkGeo, matBone);
                    spk.position.set(sgn * (pW * 0.44), 0.076 * S, spkZ);
                    spk.rotation.set(spkZ > 0 ? 0.18 : -0.18, 0, -sgn * 0.42);
                    pPivot.add(spk);
                    spkGeo.dispose();
                }
            }
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matLeather, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen,
            rTop: 0.070 * S, rJoint: 0.058 * S, rEnd: 0.050 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`,
            parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const kneeGeo = makeCurvedPatch(0.088 * S, 0.084 * S, 0.018 * S, 3.0 / (0.088 * S), 2.0 / (0.084 * S), { oval: 0.80 });
        const kneePad = makeMesh(`knee_guard_${side}`, kneeGeo, matIron);
        kneePad.position.set(0, -0.022 * S, 0.058 * S);
        leg.lowerAttachFrame.add(kneePad);
        kneeGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matLeather, sole: matIron, hardware: matBrass
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.96, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.14 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.64), -(L.torsoD * 0.52 + L.backPackDepth)], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD + L.backPackDepth }
    });
    addSocket('mouth_fx', faceRes?.jawPivot ?? trunk.headPivot, [0, L.headH * 0.30, L.headRz * 1.38], [0, 0, 0], {
        accepts: ['vfx_breath']
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [L.torsoW * 0.54, 0.04 * S, 0.02 * S], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'tome']
    });

    addAutoCollider(animGroup, { name: 'col_rat_king_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

    const limScale = roleProfile.limitsScale || 1.0;
    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {
            legLength: Number((L.upperLegLen + L.lowerLegLen + L.soleH).toFixed(4)),
            hipHeight: Number(L.hipY.toFixed(4)),
            upperLegLength: Number(L.upperLegLen.toFixed(4)),
            lowerLegLength: Number(L.lowerLegLen.toFixed(4)),
            upperArmLength: Number(L.upperArmLen.toFixed(4)),
            lowerArmLength: Number(L.lowerArmLen.toFixed(4)),
            limitsScale: Number(limScale.toFixed(3))
        }
    });
}