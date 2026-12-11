// Asset: display_mannequin | Pack: retail_shop | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'display_mannequin',
    name: 'Display Mannequin',
    pack: 'retail_shop',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets'],
    sceneTags: ['character', 'mannequin', 'retail', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'matte_white', options: ['matte_white', 'polished_brass', 'dark_obsidian'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.18, step: 0.06 },
        plinthTier: { type: 'number', group: 'structure', default: 1, min: 1, max: 3, step: 1 },
        hasJointLines: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Matte White', values: { colorway: 'matte_white', accentColor: '', buildWidth: 1.0, plinthTier: 1, hasJointLines: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Lean Mannequin', values: { colorway: 'matte_white', accentColor: '', buildWidth: 0.88, plinthTier: 1, hasJointLines: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Display', values: { colorway: 'polished_brass', accentColor: '', buildWidth: 1.18, plinthTier: 3, hasJointLines: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Glow Obsidian', values: { colorway: 'dark_obsidian', accentColor: '#00E5FF', buildWidth: 1.0, plinthTier: 2, hasJointLines: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Abstract Brass', values: { colorway: 'polished_brass', accentColor: '#FF9E2C', buildWidth: 0.94, plinthTier: 2, hasJointLines: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['apparel_display_rack', 'wooden_clothes_hanger', 'pedestal_spotlight', 'fitting_room_mirror'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, bakeConvexEdgeHighlight, makeVinylHead,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, buildVinylMittenHand, buildStylizedBoot,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['matte_white', 'polished_brass', 'dark_obsidian'], 'matte_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.88, 1.18, 1.0);
    const plinthTier = clampInt(options.plinthTier, 1, 3, 1);
    const hasJointLines = options.hasJointLines !== undefined ? Boolean(options.hasJointLines) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, plinthTier, hasJointLines, nightMode, scale: S });

    const PALETTES = {
        matte_white: { surface: '#EEEEEE', joint: '#CCCCCC', base: '#3A414A', skin: '#E5E5E5', core: '#B8C4D0' },
        polished_brass: { surface: '#D4A24C', joint: '#AA7F38', base: '#3A414A', skin: '#D4A24C', core: '#FFF6E5' },
        dark_obsidian: { surface: '#1F2430', joint: '#2E384D', base: '#1F2430', skin: '#2A303C', core: '#00E5FF' }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.matte_white;
    const coreHex = resolveHex(accentColor, pal.core);

    const L = strictLayout({
        S, headH: 0.42 * S, headRx: 0.22 * S, headRz: 0.204 * S,
        torsoH: 0.44 * S, torsoW: 0.34 * S * buildWidth, torsoD: 0.24 * S,
        hipY: 0.68 * S, torsoLocalY: 0.08 * S, chestLocalY: 0.18 * S, neckLocalY: 0.45 * S,
        shoulderLocalY: 0.37 * S, shoulderHalfW: 0.195 * S * buildWidth,
        upperArmLen: 0.22 * S, lowerArmLen: 0.21 * S,
        hipSpreadX: 0.095 * S * buildWidth, upperLegLen: 0.32 * S, lowerLegLen: 0.32 * S, soleH: 0.044 * S
    });

    const isMetal = colorway === 'polished_brass';
    const surfaceRough = isMetal ? 0.24 : 0.60;
    const surfaceMetal = isMetal ? 0.58 : 0.04;

    const matSurface = makeMat('mat_mannequin_surface', 'primary_surface', { color: pal.surface, roughness: surfaceRough, metalness: surfaceMetal, microKind: 'rubber' });
    const matJoint = makeMat('mat_mannequin_joint', 'secondary_trim', { color: pal.joint, roughness: 0.45, metalness: isMetal ? 0.50 : 0.10 });
    const matBase = makeMat('mat_mannequin_base', 'stone_mineral', { color: pal.base, roughness: 0.75, metalness: 0.05 });
    const matCore = makeMat('mat_mannequin_core', 'emissive_core', {
        color: coreHex, roughness: 0.15, metalness: 0.10,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.50 : 0.20,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.20, nightEmissive: coreHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.matte_white;
        const c = rHex(applied.accentColor, p.core);
        const metal = applied.colorway === 'polished_brass';
        const rough = metal ? 0.24 : 0.60;
        const mVal = metal ? 0.58 : 0.04;

        if (matByName.mat_mannequin_surface) {
            matByName.mat_mannequin_surface.color.set(p.surface);
            matByName.mat_mannequin_surface.roughness = rough;
            matByName.mat_mannequin_surface.metalness = mVal;
        }
        if (matByName.mat_mannequin_joint) {
            matByName.mat_mannequin_joint.color.set(p.joint);
            matByName.mat_mannequin_joint.metalness = metal ? 0.50 : 0.10;
        }
        if (matByName.mat_mannequin_base) matByName.mat_mannequin_base.color.set(p.base);
        if (matByName.mat_mannequin_core) {
            matByName.mat_mannequin_core.color.set(c);
            setDayEmissive(matByName.mat_mannequin_core, c, 0.20);
            setNightEmissive(matByName.mat_mannequin_core, c, 1.50);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    // Build Plinth (Base Stand)
    const baseW = 0.54 * S;
    const baseH = 0.03 * S * plinthTier;
    const baseGeo = bakeConvexEdgeHighlight(makeRoundedBox(baseW, baseH, baseW, 0.015 * S, 3, 2.5), 0.1);
    const baseMesh = makeMesh('mannequin_plinth', baseGeo, matBase);
    baseMesh.position.set(0, baseH * 0.5, 0);
    trunk.hipsPivot.add(baseMesh);
    baseGeo.dispose();

    // Hips / Pelvis
    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.14 * S, Math.max(hipSlice.rz * 2, 0.20 * S), 0.042 * S, 2, 2.4, 1.0);
    const pelvisMesh = markNamedPart(makeMesh('mannequin_hips', pelvisGeo, matSurface));
    pelvisMesh.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisMesh);
    pelvisGeo.dispose();

    // Torso / Chest
    const torsoGeo = torsoSpec.makeTorsoGeo();
    const torsoMesh = markNamedPart(makeMesh('mannequin_torso', torsoGeo, matSurface));
    trunk.torsoPivot.add(torsoMesh);

    // Optional Sci-Fi Joint lines (for artistic display mannequin looks)
    if (hasJointLines) {
        const lineW = L.torsoW * 1.04;
        const lineH = 0.015 * S;
        const lineGeo = makeRoundedBox(lineW, lineH, L.torsoD * 1.04, 0.005 * S, 2, 2.0);
        const jointLine = makeMesh('mannequin_waist_joint_line', lineGeo, matJoint);
        jointLine.position.set(0, 0.01 * S, 0);
        trunk.torsoPivot.add(jointLine);
        lineGeo.dispose();
    }

    // Neck Column
    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.056 * S, 0.062 * S, 0.11 * S, 12), matJoint);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    // Smooth head (Features & hair-less to replicate display mannequin aesthetics)
    const headMesh = markNamedPart(makeMesh('mannequin_head', makeVinylHead(L.headH, 20), matSurface));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    // Sleek display style stylized eyes (Blank gemstone style eyes)
    const rEye = 0.065 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, { radius: rEye, irisColor: coreHex, showLash: false, skinMat: matSurface });
        const eyeGroup = eyeObj.group;
        eyeGroup.position.set(sgn * 0.08 * S, L.headH * 0.46 + 0.02 * S, 0.16 * S);
        trunk.headPivot.add(eyeGroup);
    }

    // Arms & Hands
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matSurface, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen, rTop: 0.058 * S, rJoint: 0.048 * S, rEnd: 0.042 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 15, lowerBendXDeg: -10,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        // Display Mannequins often have chrome/brass joint hardware cuffs
        if (hasJointLines) {
            const cuffGeo = makeRoundedBox(0.065 * S, 0.03 * S, 0.065 * S, 0.008 * S, 2, 2.0);
            const jointCuff = makeMesh(`joint_cuff_${side}`, cuffGeo, matJoint);
            jointCuff.position.set(0, -L.lowerArmLen + 0.01 * S, 0);
            arm.lowerAttachFrame.add(jointCuff);
            cuffGeo.dispose();
        }

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matSurface, { lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });
    }

    // Legs & Feet
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matSurface, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen, rTop: 0.068 * S, rJoint: 0.056 * S, rEnd: 0.048 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, { leather: matSurface, sole: matJoint, hardware: matJoint }, { leg, soleH: L.soleH, scale: S });
    }

    // Add Sockets
    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.52], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier: 1, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });

    addAutoCollider(animGroup, { name: 'col_mannequin_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only',
        rigMetrics: {
            legLength: Number((L.upperLegLen + L.lowerLegLen + L.soleH).toFixed(4)),
            hipHeight: Number(L.hipY.toFixed(4)),
            upperLegLength: Number(L.upperLegLen.toFixed(4)),
            lowerLegLength: Number(L.lowerLegLen.toFixed(4)),
            upperArmLength: Number(L.upperArmLen.toFixed(4)),
            lowerArmLength: Number(L.lowerArmLen.toFixed(4))
        }
    });
}