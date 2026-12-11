// Asset: biped_walker_mech | Pack: mecha_kaiju | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16B_combat_walker_mech | Rig: biped_humanoid (lite_11 + standard_15)
// Articulated hydraulic mech biped legs, recessed cockpit hatch, dual thrusters & tactical pauldrons.

export const meta = {
    id: 'biped_walker_mech',
    name: 'Biped Walker Mech',
    pack: 'mecha_kaiju',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16B_combat_walker_mech',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['combat_mech', 'biped_walker', 'cockpit_hatch', 'articulated_legs'],
    sceneTags: ['mech', 'biped', 'walker', 'mecha', 'scifi', 'military'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ace_titan', options: ['ace_titan', 'tactical_olive', 'crimson_vanguard'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        armorBulk: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        hasMissilePods: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0, min: 0, max: 1, step: 0.05 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Ace Biped Walker',
            values: { colorway: 'ace_titan', accentColor: '', armorBulk: 1.0, hasMissilePods: true, openAmount: 0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Light Recon Frame',
            values: { colorway: 'tactical_olive', accentColor: '', armorBulk: 0.85, hasMissilePods: false, openAmount: 0, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Siege Titan',
            values: { colorway: 'crimson_vanguard', accentColor: '', armorBulk: 1.2, hasMissilePods: true, openAmount: 0, nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Night Bay Open',
            values: { colorway: 'ace_titan', accentColor: '#00E5FF', armorBulk: 1.05, hasMissilePods: true, openAmount: 0.85, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Striker Assault',
            values: { colorway: 'tactical_olive', accentColor: '#FF9E2C', armorBulk: 1.1, hasMissilePods: false, openAmount: 0, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['golden_spider_mech', 'mech_plasma_rifle', 'scifi_hangar_bay', 'mecha_drop_pod'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, lodSeg, strictLayout,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        registerJoint, registerStyleUpdater, markNamedPart,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        bakeConvexEdgeHighlight, makeVinylHead, makeHelmetShell, makeHelmetVisor,
        makeCanvasDecal, mountSurfaceDecal, makeSkinnedLimb, buildHumanoidRigTrunk,
        buildVinylMittenHand, buildTelescopingPiston, inferHeroMechVehicleRoleProfile,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ace_titan', 'tactical_olive', 'crimson_vanguard'], 'ace_titan');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const armorBulk = clamp(options.armorBulk, 0.85, 1.2, 1.0);
    const hasMissilePods = options.hasMissilePods !== undefined ? Boolean(options.hasMissilePods) : true;
    const openAmount = clamp(options.openAmount, 0, 1, 0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, armorBulk, hasMissilePods, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        ace_titan: { armor: '#DCE4EC', trim: '#2F6FD6', frame: '#323842', chrome: '#C4D0DC', brass: '#D4A24C', rubber: '#22262D', glow: '#00E5FF' },
        tactical_olive: { armor: '#5A6E4A', trim: '#3D4838', frame: '#2B3038', chrome: '#B8C4D0', brass: '#C89B48', rubber: '#1F2329', glow: '#FF9E2C' },
        crimson_vanguard: { armor: '#B8333D', trim: '#3B3F4A', frame: '#252932', chrome: '#CED8E2', brass: '#D9A74E', rubber: '#1D2026', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.ace_titan;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        armorBulk,
        footH: 0.16 * S,
        lowerLegLen: 0.58 * S,
        upperLegLen: 0.54 * S,
        hipY: 1.28 * S,
        hipOffsetX: 0.25 * S * armorBulk,
        pelvisW: 0.64 * S * armorBulk,
        pelvisH: 0.24 * S,
        pelvisD: 0.42 * S * armorBulk,
        torsoLocalY: 0.12 * S,
        chestLocalY: 0.34 * S,
        torsoH: 0.68 * S,
        torsoW: 0.84 * S * armorBulk,
        torsoD: 0.60 * S * armorBulk,
        neckLocalY: 0.70 * S,
        headH: 0.62 * S,
        shoulderX: 0.56 * S * armorBulk,
        shoulderY: 0.56 * S,
        upperArmLen: 0.44 * S,
        lowerArmLen: 0.40 * S,
        rThighTop: 0.135 * S * armorBulk,
        rKnee: 0.115 * S * armorBulk,
        rAnkle: 0.092 * S * armorBulk,
        rArmTop: 0.105 * S * armorBulk,
        rElbow: 0.088 * S * armorBulk,
        rWrist: 0.074 * S * armorBulk,
        rPistonCyl: 0.036 * S,
        rPistonRod: 0.021 * S,
        footW: 0.32 * S * armorBulk,
        footD: 0.52 * S,
        backpackW: 0.58 * S * armorBulk,
        backpackH: 0.52 * S,
        backpackD: 0.28 * S
    });

    const matArmor = makeMat('mat_mech_armor', 'primary_surface', {
        color: pal.armor,
        roughness: 0.24,
        metalness: 0.28,
        hdrMetalness: 0.46,
        microKind: 'panel_lines',
        weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matTrim = makeMat('mat_mech_trim', 'secondary_trim', {
        color: pal.trim,
        roughness: 0.34,
        metalness: 0.22,
        hdrMetalness: 0.38,
        microKind: 'panel_lines'
    });
    const matFrame = makeMat('mat_mech_frame', 'metal_hardware', {
        color: pal.frame,
        roughness: 0.44,
        metalness: 0.54,
        hdrMetalness: 0.84
    });
    const matChrome = makeMat('mat_mech_chrome', 'metal_hardware', {
        color: pal.chrome,
        roughness: 0.16,
        metalness: 0.58,
        hdrMetalness: 0.94
    });
    const matBrass = makeMat('mat_mech_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.28,
        metalness: 0.54,
        hdrMetalness: 0.88
    });
    const matRubber = makeMat('mat_mech_rubber', 'secondary_trim', {
        color: pal.rubber,
        roughness: 0.86,
        metalness: 0.04,
        microKind: 'rubber'
    });
    const matGlow = makeMat('mat_mech_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.12,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.55 : 0.38,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const unitDecalMat = makeCanvasDecal('mat_mech_unit_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#1E242D';
        ctx.beginPath();
        ctx.roundRect(w * 0.08, h * 0.16, w * 0.84, h * 0.68, 22);
        ctx.fill();
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 10;
        ctx.stroke();
        ctx.fillStyle = '#E8EEF5';
        ctx.font = 'bold 124px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('07', w * 0.5, h * 0.46, w * 0.72);
        ctx.fillStyle = '#D4A24C';
        ctx.font = 'bold 42px sans-serif';
        ctx.fillText('MK-IV BIPED', w * 0.5, h * 0.71, w * 0.74);
    }, { size: 512, roughness: 0.35, metalness: 0.12 });

    const hudDecalMat = makeCanvasDecal('mat_mech_hud_screen', (ctx, w, h) => {
        ctx.fillStyle = '#081822';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 8;
        ctx.strokeRect(20, 20, w - 40, h - 40);
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.46, w * 0.22, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = glowHex;
        ctx.font = 'bold 54px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SYS OK', w * 0.5, h * 0.46, w * 0.4);
        ctx.font = 'bold 34px monospace';
        ctx.fillText('BIPED ACTUATORS: 100%', w * 0.5, h * 0.80, w * 0.82);
    }, {
        size: 512,
        transparent: false,
        roughness: 0.14,
        metalness: 0.05,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.25 : 0.45,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.45,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.25,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ace_titan;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_mech_armor) matByName.mat_mech_armor.color.set(p.armor);
        if (matByName.mat_mech_trim) matByName.mat_mech_trim.color.set(p.trim);
        if (matByName.mat_mech_frame) matByName.mat_mech_frame.color.set(p.frame);
        if (matByName.mat_mech_chrome) matByName.mat_mech_chrome.color.set(p.chrome);
        if (matByName.mat_mech_brass) matByName.mat_mech_brass.color.set(p.brass);
        if (matByName.mat_mech_glow) {
            matByName.mat_mech_glow.color.set(g);
            setDayEmissive(matByName.mat_mech_glow, g, 0.38);
            setNightEmissive(matByName.mat_mech_glow, g, 1.55);
        }
        if (matByName.mat_mech_hud_screen) {
            setDayEmissive(matByName.mat_mech_hud_screen, g, 0.45);
            setNightEmissive(matByName.mat_mech_hud_screen, g, 1.25);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    // ---- Pelvis & Waist Inner Frame + Skirt Armor ----
    const pelvisCore = markNamedPart(makeMesh(
        'pelvis_frame_core',
        bakeConvexEdgeHighlight(makeRoundedBox(L.pelvisW * 0.86, L.pelvisH, L.pelvisD * 0.86, 0.036 * S, 2, 2.55), 0.10),
        matFrame
    ));
    pelvisCore.position.set(0, 0.02 * S, 0);
    trunk.hipsPivot.add(pelvisCore);

    const pelvisCrotch = makeMesh(
        'pelvis_front_codpiece',
        bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S * armorBulk, 0.28 * S, 0.24 * S, 0.035 * S, 2, 2.55, 0.86), 0.12),
        matTrim
    );
    pelvisCrotch.position.set(0, -0.02 * S, L.pelvisD * 0.36);
    trunk.hipsPivot.add(pelvisCrotch);

    const pelvisRearPlate = makeMesh(
        'pelvis_rear_armor',
        bakeConvexEdgeHighlight(makeRoundedBox(L.pelvisW * 0.78, 0.22 * S, 0.16 * S, 0.03 * S, 2, 2.55), 0.12),
        matArmor
    );
    pelvisRearPlate.position.set(0, 0.01 * S, -L.pelvisD * 0.40);
    trunk.hipsPivot.add(pelvisRearPlate);

    const waistSpine = makeMesh(
        'waist_hydraulic_column',
        bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S * armorBulk, 0.24 * S, 0.28 * S, 0.03 * S, 2, 2.45), 0.08),
        matFrame
    );
    waistSpine.position.set(0, 0.10 * S, 0);
    trunk.lowerTorsoHost.add(waistSpine);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const frontSkirt = makeMesh(
            `hip_skirt_front_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S * armorBulk, 0.22 * S, 0.07 * S, 0.022 * S, 2, 2.55), 0.12),
            matArmor
        );
        frontSkirt.position.set(sgn * 0.20 * S * armorBulk, -0.01 * S, L.pelvisD * 0.46);
        frontSkirt.rotation.x = -0.14;
        trunk.hipsPivot.add(frontSkirt);

        const sideSkirt = makeMesh(
            `hip_skirt_side_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, 0.22 * S, 0.28 * S, 0.024 * S, 2, 2.55), 0.12),
            matTrim
        );
        sideSkirt.position.set(sgn * (L.pelvisW * 0.50 + 0.02 * S), -0.01 * S, 0);
        sideSkirt.rotation.z = sgn * 0.16;
        trunk.hipsPivot.add(sideSkirt);

        const hipAxleGeo = makeLatheProfile([
            [0, -0.08 * S], [0.085 * S, -0.08 * S], [0.095 * S, 0], [0.085 * S, 0.08 * S], [0, 0.08 * S]
        ], lodSeg(14, 10));
        hipAxleGeo.rotateZ(Math.PI * 0.5);
        const hipAxle = makeMesh(`hip_axle_drum_${tag}`, hipAxleGeo, matFrame);
        hipAxle.position.set(sgn * (L.hipOffsetX * 0.72), 0, 0);
        trunk.hipsPivot.add(hipAxle);
        hipAxleGeo.dispose();

        if (hasMissilePods) {
            const hipRack = makeMesh(
                `hip_micro_pod_${tag}`,
                makeRecessedPanel(0.09 * S, 0.14 * S, 0.18 * S, 0.018 * S, 0.03 * S, 0.008 * S, { upAxis: sgn > 0 ? '+x' : '-x' }),
                matArmor
            );
            hipRack.position.set(sgn * (L.pelvisW * 0.56 + 0.03 * S), 0.02 * S, -0.02 * S);
            trunk.hipsPivot.add(hipRack);
        }
    }

    // ---- Articulated Biped Mech Legs (Hydraulic Pistons + Layered Greaves + Stabilizer Feet) ----
    const legRefs = {};
    for (const sgn of [1, -1]) {
        const side = sgn > 0 ? 'l' : 'r';
        const leg = makeSkinnedLimb(`mech_leg_${side}`, matFrame, {
            upperLen: L.upperLegLen,
            lowerLen: L.lowerLegLen,
            rTop: L.rThighTop * 0.82,
            rJoint: L.rKnee * 0.82,
            rEnd: L.rAnkle * 0.84,
            radialSeg: lodSeg(12, 8),
            rings: 10,
            origin: [sgn * L.hipOffsetX, 0, 0],
            restAngleZDeg: 0,
            lowerBendXDeg: 0,
            upperBoneName: `leg_${side}_pivot`,
            lowerBoneName: `shin_${side}_pivot`,
            isLeg: true,
            profile: 'anatomical_leg',
            parent: trunk.hipsPivot
        });
        legRefs[side] = leg;

        registerJoint(leg.upperBone, {
            ...leg.jointSpecs.upper,
            limitsDeg: { x: [-48, 38], y: [-18, 18], z: sgn > 0 ? [-8, 32] : [-32, 8] }
        });
        registerJoint(leg.lowerBone, {
            ...leg.jointSpecs.lower,
            limitsDeg: { x: [0, 118] }
        });
        markNamedPart(leg.upperBone);
        markNamedPart(leg.lowerBone);

        // Thigh outer chamfered armor clamshell + inner structural ribs
        const thighArmorFront = makeMesh(
            `thigh_armor_front_${side}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S * armorBulk, L.upperLegLen * 0.78, 0.25 * S * armorBulk, 0.038 * S, 2, 2.55, 1.08), 0.13),
            matArmor
        );
        thighArmorFront.position.set(0, -L.upperLegLen * 0.48, 0.025 * S);
        leg.upperAttachFrame.add(thighArmorFront);

        const thighSidePlate = makeMesh(
            `thigh_side_plate_${side}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, L.upperLegLen * 0.62, 0.22 * S * armorBulk, 0.022 * S, 2, 2.55), 0.12),
            matTrim
        );
        thighSidePlate.position.set(sgn * (0.125 * S * armorBulk), -L.upperLegLen * 0.46, 0.01 * S);
        leg.upperAttachFrame.add(thighSidePlate);

        const thighRearVent = makeMesh(
            `thigh_rear_housing_${side}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S * armorBulk, L.upperLegLen * 0.56, 0.11 * S, 0.022 * S, 2, 2.5), 0.10),
            matFrame
        );
        thighRearVent.position.set(0, -L.upperLegLen * 0.45, -0.11 * S * armorBulk);
        leg.upperAttachFrame.add(thighRearVent);

        if (side === 'l') {
            mountSurfaceDecal('decal_thigh_insignia_l', thighSidePlate, unitDecalMat, [0.15 * S, 0.15 * S], {
                face: '+x',
                surfaceOffset: 0.005 * S,
                conformToSurface: 'auto',
                parent: leg.upperAttachFrame
            });
        }

        // Exposed BJD Knee Drum Joint + Hinged Knee Guard Bumper
        const kneeDrumGeo = makeLatheProfile([
            [0, -0.135 * S * armorBulk],
            [0.105 * S * armorBulk, -0.135 * S * armorBulk],
            [0.118 * S * armorBulk, -0.095 * S * armorBulk],
            [0.118 * S * armorBulk, 0.095 * S * armorBulk],
            [0.105 * S * armorBulk, 0.135 * S * armorBulk],
            [0, 0.135 * S * armorBulk]
        ], lodSeg(16, 10));
        kneeDrumGeo.rotateZ(Math.PI * 0.5);
        const kneeDrum = makeMesh(`knee_drum_joint_${side}`, kneeDrumGeo, matFrame);
        leg.lowerAttachFrame.add(kneeDrum);
        kneeDrumGeo.dispose();

        const kneeCapBrassGeo = makeLatheProfile([
            [0, -0.145 * S * armorBulk],
            [0.055 * S, -0.145 * S * armorBulk],
            [0.062 * S, -0.125 * S * armorBulk],
            [0.062 * S, 0.125 * S * armorBulk],
            [0.055 * S, 0.145 * S * armorBulk],
            [0, 0.145 * S * armorBulk]
        ], lodSeg(12, 8));
        kneeCapBrassGeo.rotateZ(Math.PI * 0.5);
        const kneeCapBrass = makeMesh(`knee_axle_cap_${side}`, kneeCapBrassGeo, matBrass);
        leg.lowerAttachFrame.add(kneeCapBrass);
        kneeCapBrassGeo.dispose();

        const kneeBumper = makeMesh(
            `knee_armor_bumper_${side}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.21 * S * armorBulk, 0.22 * S, 0.14 * S, 0.032 * S, 2, 2.55, 0.88), 0.14),
            matTrim
        );
        kneeBumper.position.set(0, 0.03 * S, 0.135 * S * armorBulk);
        kneeBumper.rotation.x = -0.15;
        leg.lowerAttachFrame.add(kneeBumper);

        // Shin Greave Armor + Calf Thruster Cowling + Ankle Collar
        const shinGreaveFront = makeMesh(
            `shin_greave_front_${side}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.25 * S * armorBulk, L.lowerLegLen * 0.74, 0.26 * S * armorBulk, 0.04 * S, 2, 2.55, 0.90), 0.13),
            matArmor
        );
        shinGreaveFront.position.set(0, -L.lowerLegLen * 0.48, 0.035 * S);
        leg.lowerAttachFrame.add(shinGreaveFront);

        const shinCalfPod = makeMesh(
            `shin_calf_housing_${side}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.21 * S * armorBulk, L.lowerLegLen * 0.52, 0.15 * S, 0.03 * S, 2, 2.55, 1.12), 0.12),
            matTrim
        );
        shinCalfPod.position.set(0, -L.lowerLegLen * 0.44, -0.13 * S * armorBulk);
        shinCalfPod.rotation.x = 0.12;
        leg.lowerAttachFrame.add(shinCalfPod);

        const shinSideFlange = makeMesh(
            `shin_side_stabilizer_${side}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.075 * S, L.lowerLegLen * 0.56, 0.19 * S, 0.022 * S, 2, 2.55), 0.12),
            matArmor
        );
        shinSideFlange.position.set(sgn * (0.14 * S * armorBulk), -L.lowerLegLen * 0.56, 0);
        leg.lowerAttachFrame.add(shinSideFlange);

        const ankleGuard = makeMesh(
            `ankle_armor_collar_${side}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S * armorBulk, 0.11 * S, 0.24 * S, 0.028 * S, 2, 2.55), 0.12),
            matArmor
        );
        ankleGuard.position.set(0, -L.lowerLegLen + 0.05 * S, 0.02 * S);
        leg.lowerAttachFrame.add(ankleGuard);

        // Dual Coupled Telescoping Hydraulic Knee Actuators (Auto-baked into Walk clip)
        buildTelescopingPiston(
            `knee_rear_piston_${side}`,
            leg.upperAttachFrame,
            [0, -L.upperLegLen * 0.42, -0.135 * S * armorBulk],
            leg.lowerAttachFrame,
            [0, -L.lowerLegLen * 0.34, -0.145 * S * armorBulk],
            [L.rPistonCyl, L.rPistonRod],
            { cylinder: matFrame, rod: matChrome }
        );
        buildTelescopingPiston(
            `knee_side_damper_${side}`,
            leg.upperAttachFrame,
            [sgn * (0.125 * S * armorBulk), -L.upperLegLen * 0.52, -0.04 * S],
            leg.lowerAttachFrame,
            [sgn * (0.135 * S * armorBulk), -L.lowerLegLen * 0.36, -0.05 * S],
            [L.rPistonCyl * 0.78, L.rPistonRod * 0.78],
            { cylinder: matBrass, rod: matChrome }
        );

        // Wide Dual-Toe + Rear-Spur Stabilizer Foot Flush at y = 0
        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        const footHost = footPivot ?? leg.lowerAttachFrame;
        const footOriginY = footPivot ? 0 : -L.lowerLegLen;

        const footCore = makeMesh(
            `foot_ankle_block_${side}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.footW * 0.76, L.footH * 0.68, L.footD * 0.56, 0.028 * S, 2, 2.5), 0.10),
            matFrame
        );
        footCore.position.set(0, footOriginY - L.footH * 0.36, 0.02 * S);
        footHost.add(footCore);

        const footSole = makeMesh(
            `foot_rubber_sole_${side}`,
            makeRoundedBox(L.footW * 0.94, L.footH * 0.34, L.footD * 0.86, 0.022 * S, 2, 2.5),
            matRubber
        );
        footSole.position.set(0, footOriginY - L.footH * 0.83, 0.04 * S);
        footHost.add(footSole);

        for (const toeSgn of [-1, 1]) {
            const toeClaw = makeMesh(
                `foot_toe_${toeSgn > 0 ? 'outer' : 'inner'}_${side}`,
                bakeConvexEdgeHighlight(makeRoundedBox(L.footW * 0.42, L.footH * 0.58, 0.22 * S, 0.028 * S, 2, 2.55, 0.86), 0.13),
                matArmor
            );
            toeClaw.position.set(toeSgn * (L.footW * 0.26), footOriginY - L.footH * 0.58, L.footD * 0.36);
            footHost.add(toeClaw);
        }

        const heelSpur = makeMesh(
            `foot_heel_spur_${side}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.footW * 0.56, L.footH * 0.54, 0.18 * S, 0.024 * S, 2, 2.55), 0.12),
            matTrim
        );
        heelSpur.position.set(0, footOriginY - L.footH * 0.60, -L.footD * 0.34);
        footHost.add(heelSpur);

        const footInstep = makeMesh(
            `foot_instep_plate_${side}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.footW * 0.68, L.footH * 0.44, 0.20 * S, 0.025 * S, 2, 2.55), 0.12),
            matTrim
        );
        footInstep.position.set(0, footOriginY - L.footH * 0.24, L.footD * 0.20);
        footInstep.rotation.x = 0.28;
        footHost.add(footInstep);
    }

    // ---- Torso Core, Recessed Cockpit Bay & Openable Cockpit Hatch ----
    const torsoCoreY = trunk.toUpperTorsoY(L.torsoH * 0.52);
    const torsoHull = markNamedPart(makeMesh(
        'torso_chassis_hull',
        bakeConvexEdgeHighlight(makeRoundedBox(L.torsoW, L.torsoH * 0.88, L.torsoD * 0.84, 0.044 * S, 2, 2.55, 1.12), 0.12),
        matArmor
    ));
    torsoHull.position.set(0, torsoCoreY, -0.02 * S);
    trunk.upperTorsoHost.add(torsoHull);

    const chestRecess = makeMesh(
        'chest_cockpit_bay',
        makeRecessedPanel(L.torsoW * 0.56, L.torsoH * 0.54, 0.20 * S, 0.04 * S, 0.13 * S, 0.015 * S, { upAxis: '+z' }),
        matFrame
    );
    chestRecess.position.set(0, trunk.toUpperTorsoY(L.torsoH * 0.52), L.torsoD * 0.34);
    trunk.upperTorsoHost.add(chestRecess);

    const pilotSeatBack = makeMesh(
        'cockpit_pilot_seat',
        makeRoundedBox(0.24 * S, 0.24 * S, 0.07 * S, 0.018 * S, 2, 2.5),
        matRubber
    );
    pilotSeatBack.position.set(0, trunk.toUpperTorsoY(L.torsoH * 0.50), L.torsoD * 0.29);
    trunk.upperTorsoHost.add(pilotSeatBack);

    const cockpitHud = makeMesh(
        'cockpit_hud_console',
        makeRoundedBox(0.26 * S, 0.12 * S, 0.025 * S, 0.008 * S, 1, 2.5),
        hudDecalMat,
        false
    );
    cockpitHud.position.set(0, trunk.toUpperTorsoY(L.torsoH * 0.60), L.torsoD * 0.39);
    cockpitHud.rotation.x = -0.25;
    trunk.upperTorsoHost.add(cockpitHud);

    for (const sgn of [-1, 1]) {
        const chestIntake = makeMesh(
            `chest_intake_vent_${sgn > 0 ? 'l' : 'r'}`,
            makeRecessedPanel(0.16 * S * armorBulk, 0.24 * S, 0.14 * S, 0.022 * S, 0.05 * S, 0.01 * S, { upAxis: '+z' }),
            matTrim
        );
        chestIntake.position.set(sgn * (L.torsoW * 0.35), trunk.toUpperTorsoY(L.torsoH * 0.54), L.torsoD * 0.38);
        trunk.upperTorsoHost.add(chestIntake);
    }

    const cockpitPivot = markNamedPart(mountPivotAtLocal(
        'cockpit_pivot',
        trunk.upperTorsoHost,
        [0, trunk.toUpperTorsoY(L.torsoH * 0.24), L.torsoD * 0.45],
        { role: 'cockpit_hatch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 75] }, defaultOpenRatio: openAmount }
    ));
    const cockpitOffset = makeOffsetGroup(cockpitPivot, 'cockpit_hatch_offset', [openAmount * (62 * Math.PI / 180), 0, 0]);
    const cockpitHatch = makeMesh(
        'cockpit_hatch_door',
        bakeConvexEdgeHighlight(makeRoundedBox(L.torsoW * 0.52, L.torsoH * 0.52, 0.08 * S, 0.03 * S, 2, 2.55, 0.94), 0.14),
        matTrim
    );
    cockpitHatch.position.set(0, L.torsoH * 0.25, 0.03 * S);
    cockpitOffset.add(cockpitHatch);

    const chestCoreBeacon = makeMesh(
        'chest_reactor_core',
        makeRoundedBox(0.14 * S, 0.07 * S, 0.035 * S, 0.012 * S, 2, 2.5),
        matGlow,
        false
    );
    chestCoreBeacon.position.set(0, L.torsoH * 0.39, 0.072 * S);
    cockpitOffset.add(chestCoreBeacon);

    mountSurfaceDecal('decal_chest_unit', cockpitHatch, unitDecalMat, [0.22 * S, 0.16 * S], {
        face: '+z',
        offsetUV: [0, -0.04 * S],
        surfaceOffset: 0.005 * S,
        conformToSurface: 'auto',
        parent: cockpitOffset
    });

    // ---- Backpack Reactor & Dual Articulated Thrusters ----
    const backpackHousing = markNamedPart(makeMesh(
        'backpack_reactor_housing',
        bakeConvexEdgeHighlight(makeRoundedBox(L.backpackW, L.backpackH, L.backpackD, 0.04 * S, 2, 2.55), 0.12),
        matTrim
    ));
    backpackHousing.position.set(0, trunk.toUpperTorsoY(L.torsoH * 0.54), -L.torsoD * 0.46 - L.backpackD * 0.34);
    trunk.upperTorsoHost.add(backpackHousing);

    const backpackVent = makeMesh(
        'backpack_heat_sink',
        makeRecessedPanel(L.backpackW * 0.64, L.backpackH * 0.34, 0.09 * S, 0.022 * S, 0.04 * S, 0.008 * S, { upAxis: '-z' }),
        matFrame
    );
    backpackVent.position.set(0, trunk.toUpperTorsoY(L.torsoH * 0.62), -L.torsoD * 0.46 - L.backpackD * 0.80);
    trunk.upperTorsoHost.add(backpackVent);

    const thrusterPivots = {};
    for (const sgn of [1, -1]) {
        const side = sgn > 0 ? 'l' : 'r';
        const thrPivot = markNamedPart(mountPivotAtLocal(
            `thruster_${side}_pivot`,
            trunk.upperTorsoHost,
            [sgn * (L.backpackW * 0.30), trunk.toUpperTorsoY(L.torsoH * 0.34), -L.torsoD * 0.46 - L.backpackD * 0.56],
            { role: 'thruster_gimbal', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-25, 25] } }
        ));
        thrusterPivots[side] = thrPivot;

        const nozzleGeo = makeLatheProfile([
            [0, 0.04 * S],
            [0.075 * S, 0.04 * S],
            [0.105 * S, -0.18 * S],
            [0.082 * S, -0.18 * S],
            [0, -0.08 * S]
        ], lodSeg(14, 10));
        const nozzleMesh = makeMesh(`thruster_nozzle_${side}`, nozzleGeo, matFrame);
        nozzleMesh.rotation.x = 0.24;
        thrPivot.add(nozzleMesh);
        nozzleGeo.dispose();

        const thrCoreGeo = makeLatheProfile([
            [0, -0.07 * S],
            [0.056 * S, -0.07 * S],
            [0.068 * S, -0.15 * S],
            [0, -0.15 * S]
        ], lodSeg(12, 8));
        const thrCore = makeMesh(`thruster_glow_core_${side}`, thrCoreGeo, matGlow, false);
        thrCore.rotation.x = 0.24;
        thrPivot.add(thrCore);
        thrCoreGeo.dispose();

        if (hasMissilePods) {
            const pod = makeMesh(
                `backpack_missile_pod_${side}`,
                makeRecessedPanel(0.22 * S, 0.24 * S, 0.30 * S, 0.028 * S, 0.07 * S, 0.01 * S, { upAxis: '+z' }),
                matArmor
            );
            pod.position.set(sgn * (L.backpackW * 0.52 + 0.06 * S), trunk.toUpperTorsoY(L.torsoH * 0.88), -L.torsoD * 0.38);
            trunk.upperTorsoHost.add(pod);

            const winglet = makeMesh(
                `backpack_stabilizer_fin_${side}`,
                bakeConvexEdgeHighlight(makeRoundedBox(0.045 * S, 0.34 * S, 0.16 * S, 0.014 * S, 2, 2.55, 0.65), 0.12),
                matArmor
            );
            winglet.position.set(sgn * (L.backpackW * 0.54), trunk.toUpperTorsoY(L.torsoH * 0.56), -L.torsoD * 0.46 - L.backpackD * 0.64);
            winglet.rotation.z = -sgn * 0.34;
            trunk.upperTorsoHost.add(winglet);
        }
    }

    // ---- Neck Column, Combat Mech Helmet, Conformal Visor & Asymmetric Comms Mast ----
    const neckGeo = makeLatheProfile([
        [0, 0], [0.13 * S, 0], [0.115 * S, 0.16 * S], [0, 0.16 * S]
    ], lodSeg(12, 8));
    const neckMesh = makeMesh('neck_column', neckGeo, matFrame);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.04 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);
    neckGeo.dispose();

    const headCenterY = L.headH * 0.46;
    const headCore = makeMesh('head_inner_cranium', makeVinylHead(L.headH * 0.92, lodSeg(16, 12)), matFrame);
    headCore.position.set(0, headCenterY, 0);
    trunk.headPivot.add(headCore);

    const helmCfg = {
        style: 'combat_helm',
        expand: 0.032 * S,
        crownExpand: 0.042 * S,
        sideExpand: 0.035 * S,
        backExpand: 0.038 * S,
        wallThick: 0.026 * S,
        faceOpenHalfWDeg: 54,
        chinGuard: false
    };
    const helmShell = markNamedPart(makeMesh(
        'mech_helmet_shell',
        bakeConvexEdgeHighlight(makeHelmetShell(L.headH, helmCfg), 0.12),
        matArmor
    ));
    helmShell.position.set(0, headCenterY, 0);
    trunk.headPivot.add(helmShell);

    const visorMesh = markNamedPart(makeMesh(
        'mech_tactical_visor',
        makeHelmetVisor(L.headH, { ...helmCfg, visorStyle: 'tactical_armored' }),
        matGlow,
        false
    ));
    visorMesh.position.set(0, headCenterY, 0);
    trunk.headPivot.add(visorMesh);

    const chinPlate = makeMesh(
        'mech_chin_guard',
        bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.13 * S, 0.16 * S, 0.026 * S, 2, 2.55, 0.84), 0.12),
        matTrim
    );
    chinPlate.position.set(0, headCenterY - L.headH * 0.28, L.headH * 0.34);
    trunk.headPivot.add(chinPlate);

    const headCrest = makeMesh(
        'head_sensor_crest',
        bakeConvexEdgeHighlight(makeRoundedBox(0.09 * S, 0.12 * S, 0.34 * S, 0.02 * S, 2, 2.55), 0.12),
        matTrim
    );
    headCrest.position.set(0, headCenterY + L.headH * 0.48, 0.02 * S);
    trunk.headPivot.add(headCrest);

    // Asymmetric right-side tactical comms antenna (clear of pauldrons)
    const commsPod = makeMesh(
        'head_comms_pod_r',
        bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, 0.14 * S, 0.14 * S, 0.02 * S, 2, 2.5), 0.10),
        matFrame
    );
    commsPod.position.set(-L.headH * 0.50, headCenterY + 0.02 * S, -0.02 * S);
    trunk.headPivot.add(commsPod);

    makeStrutBetween(
        'head_comms_antenna_r',
        [-L.headH * 0.52, headCenterY + 0.06 * S, -0.04 * S],
        [-L.headH * 0.58, headCenterY + 0.42 * S, -0.14 * S],
        [0.016 * S, 0.008 * S],
        matBrass,
        { parent: trunk.headPivot }
    );

    // ---- Articulated Pauldrons & Biped Mech Arms ----
    const armRefs = {};
    const mittenRefs = {};
    for (const sgn of [1, -1]) {
        const side = sgn > 0 ? 'l' : 'r';
        const pauldronPivot = markNamedPart(mountPivotAtLocal(
            `pauldron_${side}_pivot`,
            trunk.upperTorsoHost,
            [sgn * (L.shoulderX - 0.04 * S), trunk.toUpperTorsoY(L.shoulderY + 0.11 * S), 0],
            { role: 'pauldron_hinge', order: 'XYZ', axes: ['z'], limitsDeg: { z: sgn > 0 ? [-8, 38] : [-38, 8] } }
        ));
        const pauldronShell = makeMesh(
            `pauldron_armor_${side}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S * armorBulk, 0.24 * S, 0.34 * S * armorBulk, 0.04 * S, 2, 2.55, 0.88), 0.14),
            side === 'l' ? matArmor : matTrim
        );
        pauldronShell.position.set(sgn * (0.14 * S * armorBulk), 0.02 * S, 0);
        pauldronShell.rotation.z = -sgn * 0.18;
        pauldronPivot.add(pauldronShell);

        if (side === 'l') {
            const shieldFin = makeMesh(
                'pauldron_reactive_plate_l',
                bakeConvexEdgeHighlight(makeRoundedBox(0.06 * S, 0.32 * S, 0.28 * S, 0.018 * S, 2, 2.55), 0.14),
                matTrim
            );
            shieldFin.position.set(0.27 * S * armorBulk, -0.02 * S, 0.02 * S);
            pauldronPivot.add(shieldFin);
        }

        const arm = makeSkinnedLimb(`mech_arm_${side}`, matFrame, {
            upperLen: L.upperArmLen,
            lowerLen: L.lowerArmLen,
            rTop: L.rArmTop * 0.82,
            rJoint: L.rElbow * 0.82,
            rEnd: L.rWrist * 0.84,
            radialSeg: lodSeg(10, 8),
            rings: 8,
            origin: [sgn * L.shoulderX, trunk.toUpperTorsoY(L.shoulderY), 0],
            restAngleZDeg: sgn * 10,
            lowerBendXDeg: -14,
            upperBoneName: `arm_${side}_pivot`,
            lowerBoneName: `forearm_${side}_pivot`,
            parent: trunk.upperTorsoHost
        });
        armRefs[side] = arm;

        registerJoint(arm.upperBone, {
            ...arm.jointSpecs.upper,
            limitsDeg: { x: [-120, 65], y: [-45, 45], z: sgn > 0 ? [-15, 110] : [-110, 15] }
        });
        registerJoint(arm.lowerBone, {
            ...arm.jointSpecs.lower,
            limitsDeg: { x: [-116, 0] }
        });
        markNamedPart(arm.upperBone);
        markNamedPart(arm.lowerBone);

        const bicepArmor = makeMesh(
            `bicep_armor_${side}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S * armorBulk, L.upperArmLen * 0.64, 0.19 * S * armorBulk, 0.03 * S, 2, 2.55), 0.12),
            matArmor
        );
        bicepArmor.position.set(0, -L.upperArmLen * 0.48, 0);
        arm.upperAttachFrame.add(bicepArmor);

        const forearmGauntlet = makeMesh(
            `forearm_gauntlet_${side}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.21 * S * armorBulk, L.lowerArmLen * 0.72, 0.22 * S * armorBulk, 0.032 * S, 2, 2.55, 0.92), 0.13),
            matArmor
        );
        forearmGauntlet.position.set(0, -L.lowerArmLen * 0.46, 0.015 * S);
        arm.lowerAttachFrame.add(forearmGauntlet);

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matFrame, {
            lowerArmLen: L.lowerArmLen,
            isWristPivot: Boolean(handPivot),
            endRestRot: arm.endRestRot,
            scale: S * 1.12
        });
        mittenRefs[side] = mitten;
    }

    // ---- Sockets (Mandatory Biped Baseline + Mech Extensions) ----
    if (mittenRefs.r) {
        addSocket('hand_r', mittenRefs.r.host, mittenRefs.r.gripLocalPos, armRefs.r.handSocketForwardRot, {
            accepts: ['weapon_melee', 'weapon_ranged', 'tool'],
            tagRotOffsets: { weapon_ranged: [-Math.PI / 2, 0, 0] }
        });
    }
    if (mittenRefs.l) {
        addSocket('hand_l', mittenRefs.l.host, mittenRefs.l.gripLocalPos, armRefs.l.handSocketForwardRot, {
            accepts: ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: { shield: [-Math.PI / 2, 0, 0] }
        });
    }
    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.98, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headH * 0.48, headRz: L.headH * 0.48, hairCrownExpand: 0.04 * S }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.54), -L.torsoD * 0.46 - L.backpackD * 0.86], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth: armorBulk, pauldronsTier: 3, shoulderHalfW: L.shoulderX, chestDepth: L.torsoD }
    });
    addSocket('shoulder_mount_r', trunk.upperTorsoHost, [-L.shoulderX - 0.08 * S, trunk.toUpperTorsoY(L.torsoH * 0.90), 0.06 * S], [0, 0, 0], {
        accepts: ['weapon_ranged']
    });
    addSocket('thruster_fx_l', thrusterPivots.l, [0, -0.20 * S, -0.05 * S], [Math.PI * 0.5, 0, 0], {
        accepts: ['vfx_thruster']
    });
    addSocket('thruster_fx_r', thrusterPivots.r, [0, -0.20 * S, -0.05 * S], [Math.PI * 0.5, 0, 0], {
        accepts: ['vfx_thruster']
    });

    // ---- Analytical Colliders (1–6 total) ----
    addAutoCollider(animGroup, { name: 'col_mech_body', type: 'capsule', layer: 'character' });
    addAutoCollider(torsoHull, { name: 'col_mech_torso', type: 'box', parentNode: trunk.upperTorsoHost, layer: 'vehicle' });
    addAutoCollider(legRefs.l.upperAttachFrame, { name: 'col_leg_l', type: 'capsule', parentNode: legRefs.l.upperBone, layer: 'character' });
    addAutoCollider(legRefs.r.upperAttachFrame, { name: 'col_leg_r', type: 'capsule', parentNode: legRefs.r.upperBone, layer: 'character' });

    const totalLegLen = L.upperLegLen + L.lowerLegLen + L.footH;
    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {
            legLength: Number(totalLegLen.toFixed(4)),
            hipHeight: Number(L.hipY.toFixed(4)),
            upperLegLength: Number(L.upperLegLen.toFixed(4)),
            lowerLegLength: Number(L.lowerLegLen.toFixed(4)),
            upperArmLength: Number(L.upperArmLen.toFixed(4)),
            lowerArmLength: Number(L.lowerArmLen.toFixed(4))
        }
    });
}