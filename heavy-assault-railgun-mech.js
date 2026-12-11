// Asset: heavy_assault_railgun_mech | Pack: mecha_kaiju | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16B_combat_walker_mech | Rig: biped_humanoid (Unified Hybrid Skinned + Mechanical Pistons)
// Heroic Heavy Assault Bipedal Mech with Twin-Rail Electromagnetic Cannon, Reactive Shield, Cockpit Hatch & Thruster Pack

export const meta = {
    id: 'heavy_assault_railgun_mech',
    name: 'Heavy Assault Bipedal Railgun Mech',
    pack: 'mecha_kaiju',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16B_combat_walker_mech',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['combat_mech', 'bipedal_walker', 'railgun_artillery', 'articulated_cockpit'],
    sceneTags: ['mech', 'biped', 'railgun', 'heavy_assault', 'scifi', 'mecha'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'vanguard_steel', options: ['vanguard_steel', 'crimson_siege', 'arctic_sentinel'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        armorBulk: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        hasMissilePods: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Vanguard Railgun',
            values: { colorway: 'vanguard_steel', accentColor: '', armorBulk: 1.0, hasMissilePods: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Striker Frame',
            values: { colorway: 'vanguard_steel', accentColor: '', armorBulk: 0.85, hasMissilePods: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Crimson Juggernaut',
            values: { colorway: 'crimson_siege', accentColor: '', armorBulk: 1.2, hasMissilePods: true, openAmount: 0.0, nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Night Bay Open',
            values: { colorway: 'arctic_sentinel', accentColor: '#00E5FF', armorBulk: 1.05, hasMissilePods: true, openAmount: 0.7, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Assault Breacher',
            values: { colorway: 'crimson_siege', accentColor: '#FF9E2C', armorBulk: 1.15, hasMissilePods: false, openAmount: 0.0, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['golden_spider_mech', 'mecha_drop_pod', 'plasma_ammo_crate', 'orbital_defense_turret'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        buildHumanoidRigTrunk, makeSkinnedLimb, buildVinylMittenHand, buildTelescopingPiston,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeStrutBetween,
        makeVinylHead, makeHelmetShell, makeHelmetVisor,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['vanguard_steel', 'crimson_siege', 'arctic_sentinel'], 'vanguard_steel');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const armorBulk = clamp(options.armorBulk, 0.85, 1.2, 1.0);
    const hasMissilePods = options.hasMissilePods !== undefined ? Boolean(options.hasMissilePods) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, armorBulk, hasMissilePods, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: '16B_combat_walker_mech',
        rigClass: meta.rigClass,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        vanguard_steel: {
            armor: '#4A5B6E',
            trim: '#D4A24C',
            panel: '#2F3B48',
            frame: '#2A3038',
            chrome: '#C4D0DC',
            rubber: '#23272D',
            glow: '#00E5FF',
            stencil: '#F5E6C4'
        },
        crimson_siege: {
            armor: '#9E2B36',
            trim: '#D8A852',
            panel: '#3A2328',
            frame: '#262A32',
            chrome: '#CBD4DE',
            rubber: '#202227',
            glow: '#FF9E2C',
            stencil: '#FFF2DC'
        },
        arctic_sentinel: {
            armor: '#D6E0EA',
            trim: '#355A8A',
            panel: '#5B6B7C',
            frame: '#313944',
            chrome: '#D2DEE8',
            rubber: '#252A30',
            glow: '#00E5FF',
            stencil: '#1B2838'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.vanguard_steel;
    const glowHex = resolveHex(accentColor, pal.glow);

    const soleH = 0.12 * S;
    const upperLegLen = 0.56 * S;
    const lowerLegLen = 0.58 * S;
    const legOriginOffsetY = -0.04 * S;
    const hipY = soleH + upperLegLen + lowerLegLen - legOriginOffsetY;
    const torsoH = 0.78 * S;
    const headH = 0.68 * S;

    const L = strictLayout({
        S,
        armorBulk,
        soleH,
        upperLegLen,
        lowerLegLen,
        legOriginOffsetY,
        hipY,
        torsoLocalY: 0.18 * S,
        chestLocalY: 0.36 * S,
        torsoH,
        neckLocalY: torsoH + 0.02 * S,
        headH,
        torsoW: (0.76 + 0.14 * armorBulk) * S,
        torsoD: (0.60 + 0.10 * armorBulk) * S,
        waistW: (0.46 + 0.06 * armorBulk) * S,
        waistD: (0.40 + 0.05 * armorBulk) * S,
        pelvisW: (0.64 + 0.08 * armorBulk) * S,
        pelvisH: 0.24 * S,
        pelvisD: (0.46 + 0.06 * armorBulk) * S,
        hipHalfW: (0.24 + 0.04 * armorBulk) * S,
        shoulderLocalY: 0.64 * S,
        shoulderHalfW: (0.48 + 0.08 * armorBulk) * S,
        upperArmLen: 0.44 * S,
        lowerArmLen: 0.46 * S,
        railLen: 1.38 * S,
        packW: (0.66 + 0.06 * armorBulk) * S,
        packH: 0.60 * S,
        packD: 0.34 * S,
        hasMissilePods
    });

    const matArmor = makeMat('mat_mech_armor', 'primary_surface', {
        color: pal.armor,
        roughness: 0.24,
        metalness: 0.28,
        hdrMetalness: 0.58,
        microKind: 'panel_lines',
        weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matPanel = makeMat('mat_mech_panel', 'secondary_trim', {
        color: pal.panel,
        roughness: 0.34,
        metalness: 0.30,
        hdrMetalness: 0.62,
        microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_mech_trim', 'secondary_trim', {
        color: pal.trim,
        roughness: 0.28,
        metalness: 0.46,
        hdrMetalness: 0.82,
        microKind: 'metal'
    });
    const matFrame = makeMat('mat_mech_frame', 'metal_hardware', {
        color: pal.frame,
        roughness: 0.44,
        metalness: 0.54,
        hdrMetalness: 0.86,
        microKind: 'metal'
    });
    const matChrome = makeMat('mat_mech_chrome', 'metal_hardware', {
        color: pal.chrome,
        roughness: 0.18,
        metalness: 0.58,
        hdrMetalness: 0.94
    });
    const matRubber = makeMat('mat_mech_rubber', 'secondary_trim', {
        color: pal.rubber,
        roughness: 0.86,
        metalness: 0.04,
        microKind: 'rubber'
    });
    const matGlass = makeMat('mat_mech_glass', 'glass_clear', {
        color: '#6BB8D8',
        roughness: 0.10,
        metalness: 0.18,
        transparent: true,
        opacity: 0.70,
        depthWrite: false
    });
    const matGlow = makeMat('mat_mech_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.12,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.65 : 0.40,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.40,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const decalChest = makeCanvasDecal('decal_chest_unit', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.trim;
        ctx.fillRect(20, 22, w - 40, 14);
        ctx.fillRect(20, h - 36, w - 40, 12);
        ctx.fillStyle = pal.stencil;
        ctx.font = 'bold 96px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('07', 34, h * 0.50, 160);
        ctx.font = 'bold 30px sans-serif';
        ctx.fillText('HVY-RAIL', 210, h * 0.40, 260);
        ctx.font = 'bold 22px monospace';
        ctx.fillStyle = pal.trim;
        ctx.fillText('MK-IV VANGUARD', 210, h * 0.64, 260);
        for (let i = 0; i < 6; i++) {
            ctx.fillStyle = i % 2 === 0 ? pal.trim : '#1B2026';
            ctx.fillRect(36 + i * 24, h - 22, 18, 8);
        }
    }, { width: 512, height: 256, roughness: 0.34, metalness: 0.12 });

    const decalShield = makeCanvasDecal('decal_shield_emblem', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = pal.trim;
        ctx.lineWidth = 14;
        ctx.beginPath();
        ctx.moveTo(w * 0.5, 40);
        ctx.lineTo(w - 58, h * 0.34);
        ctx.lineTo(w - 90, h - 68);
        ctx.lineTo(w * 0.5, h - 34);
        ctx.lineTo(90, h - 68);
        ctx.lineTo(58, h * 0.34);
        ctx.closePath();
        ctx.stroke();

        ctx.fillStyle = pal.trim;
        ctx.beginPath();
        ctx.moveTo(w * 0.5, 96);
        ctx.lineTo(w * 0.76, h * 0.46);
        ctx.lineTo(w * 0.5, h * 0.38);
        ctx.lineTo(w * 0.24, h * 0.46);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = pal.stencil;
        ctx.font = 'bold 110px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('07', w * 0.5, h * 0.64, 280);
        ctx.font = 'bold 28px monospace';
        ctx.fillText('ASSAULT DIV', w * 0.5, h * 0.82, 320);
    }, { width: 512, height: 512, roughness: 0.32, metalness: 0.14 });

    const decalHud = makeCanvasDecal('decal_cockpit_hud', (ctx, w, h) => {
        ctx.fillStyle = '#08141C';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 4;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.beginPath();
        ctx.arc(w * 0.30, h * 0.52, 34, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(w * 0.30 - 44, h * 0.52);
        ctx.lineTo(w * 0.30 + 44, h * 0.52);
        ctx.moveTo(w * 0.30, h * 0.52 - 44);
        ctx.lineTo(w * 0.30, h * 0.52 + 44);
        ctx.stroke();
        ctx.fillStyle = glowHex;
        ctx.font = 'bold 22px monospace';
        ctx.textAlign = 'left';
        ctx.fillText('RAIL: 98%', w * 0.52, h * 0.38, 110);
        ctx.fillText('LOCK: ON', w * 0.52, h * 0.68, 110);
    }, {
        width: 256,
        height: 128,
        transparent: false,
        roughness: 0.18,
        metalness: 0.05,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.55,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.vanguard_steel;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_mech_armor) matByName.mat_mech_armor.color.set(p.armor);
        if (matByName.mat_mech_panel) matByName.mat_mech_panel.color.set(p.panel);
        if (matByName.mat_mech_trim) matByName.mat_mech_trim.color.set(p.trim);
        if (matByName.mat_mech_frame) matByName.mat_mech_frame.color.set(p.frame);
        if (matByName.mat_mech_glow) {
            matByName.mat_mech_glow.color.set(g);
            setDayEmissive(matByName.mat_mech_glow, g, 0.40);
            setNightEmissive(matByName.mat_mech_glow, g, 1.65);
        }
        if (matByName.decal_cockpit_hud) {
            setDayEmissive(matByName.decal_cockpit_hud, g, 0.55);
            setNightEmissive(matByName.decal_cockpit_hud, g, 1.45);
        }
    });

    // ---- 1. Humanoid Trunk Rig (lite_11 default / standard_15 Unity-ready) ----
    const trunk = buildHumanoidRigTrunk(animGroup, L, {
        rigTier: options.rigTier ?? 'lite_11',
        useBones: true
    });
    const { hipsPivot, torsoPivot, upperTorsoHost, headPivot, toUpperTorsoY } = trunk;

    // ---- 2. Pelvis, Waist Core & Armored Skirt Plates ----
    const pelvisCore = markNamedPart(makeMesh(
        'mech_pelvis_block',
        bakeConvexEdgeHighlight(makeRoundedBox(L.pelvisW, L.pelvisH, L.pelvisD, 0.036 * S, 2, 2.55)),
        matFrame
    ));
    hipsPivot.add(pelvisCore);

    const crotchArmor = makeMesh(
        'mech_crotch_armor',
        bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.28 * S, L.pelvisD + 0.10 * S, 0.032 * S, 2, 2.55, 0.84)),
        matArmor
    );
    crotchArmor.position.set(0, -0.02 * S, 0.03 * S);
    hipsPivot.add(crotchArmor);

    const crotchTrim = makeMesh(
        'mech_crotch_crest',
        bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.14 * S, 0.05 * S, 0.012 * S, 2, 2.55)),
        matTrim
    );
    crotchTrim.position.set(0, 0.02 * S, L.pelvisD * 0.5 + 0.08 * S);
    hipsPivot.add(crotchTrim);

    for (const [idx, sgn] of [-1, 1].entries()) {
        const tag = sgn > 0 ? 'l' : 'r';
        const frontSkirt = makeMesh(
            `mech_front_skirt_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.24 * S, 0.08 * S, 0.02 * S, 2, 2.55)),
            matArmor
        );
        frontSkirt.position.set(sgn * (0.21 * S), -0.06 * S, L.pelvisD * 0.5 + 0.02 * S);
        frontSkirt.rotation.set(-0.14, sgn * 0.12, sgn * 0.06);
        hipsPivot.add(frontSkirt);

        const sideSkirt = makeMesh(
            `mech_side_skirt_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.10 * S, 0.24 * S, 0.34 * S, 0.022 * S, 2, 2.55)),
            matPanel
        );
        sideSkirt.position.set(sgn * (L.pelvisW * 0.5 + 0.05 * S), -0.04 * S, -0.01 * S);
        sideSkirt.rotation.z = sgn * 0.12;
        hipsPivot.add(sideSkirt);

        const rearSkirt = makeMesh(
            `mech_rear_skirt_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.26 * S, 0.10 * S, 0.022 * S, 2, 2.55)),
            matArmor
        );
        rearSkirt.position.set(sgn * (0.18 * S), -0.05 * S, -L.pelvisD * 0.5 - 0.03 * S);
        rearSkirt.rotation.x = 0.18;
        hipsPivot.add(rearSkirt);
        void idx;
    }

    // ---- 3. Articulated Legs (Skinned Inner Skeleton + Chamfered Armor + Telescoping Knee Pistons + Dual-Toe Feet) ----
    const buildMechLeg = (side) => {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`mech_leg_${side}`, matFrame, {
            upperLen: L.upperLegLen,
            lowerLen: L.lowerLegLen,
            rTop: 0.105 * S,
            rJoint: 0.092 * S,
            rEnd: 0.082 * S,
            radialSeg: 10,
            origin: [sgn * L.hipHalfW, L.legOriginOffsetY, 0],
            restAngleZDeg: 0,
            lowerBendXDeg: 0,
            upperBoneName: `leg_${side}_pivot`,
            lowerBoneName: `shin_${side}_pivot`,
            isLeg: true,
            parent: hipsPivot
        });
        registerJoint(leg.upperBone, { ...leg.jointSpecs.upper, limitsDeg: { x: [-48, 36], y: [-18, 18], z: [-18, 18] } });
        registerJoint(leg.lowerBone, { ...leg.jointSpecs.lower, limitsDeg: { x: [0, 105] } });

        const hipDrumGeo = makeLatheProfile([[0, -0.09 * S], [0.11 * S, -0.09 * S], [0.11 * S, 0.09 * S], [0, 0.09 * S]], 12);
        hipDrumGeo.rotateZ(Math.PI * 0.5);
        const hipDrum = makeMesh(`hip_drum_${side}`, hipDrumGeo, matFrame);
        leg.upperAttachFrame.add(hipDrum);
        hipDrumGeo.dispose();

        const thighArmor = makeMesh(
            `thigh_armor_${side}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S * (0.9 + 0.1 * armorBulk), L.upperLegLen * 0.78, 0.28 * S, 0.032 * S, 2, 2.55, 1.08)),
            matArmor
        );
        thighArmor.position.set(sgn * 0.015 * S, -L.upperLegLen * 0.46, 0.02 * S);
        leg.upperAttachFrame.add(thighArmor);

        const thighSidePlate = makeMesh(
            `thigh_side_plate_${side}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.06 * S, L.upperLegLen * 0.56, 0.20 * S, 0.014 * S, 2, 2.55)),
            matPanel
        );
        thighSidePlate.position.set(sgn * (0.14 * S), -L.upperLegLen * 0.46, 0.01 * S);
        leg.upperAttachFrame.add(thighSidePlate);

        const kneeDrumGeo = makeLatheProfile([[0, -0.105 * S], [0.095 * S, -0.105 * S], [0.095 * S, 0.105 * S], [0, 0.105 * S]], 12);
        kneeDrumGeo.rotateZ(Math.PI * 0.5);
        const kneeDrum = makeMesh(`knee_drum_${side}`, kneeDrumGeo, matFrame);
        leg.lowerAttachFrame.add(kneeDrum);
        kneeDrumGeo.dispose();

        const kneeGuard = makeMesh(
            `knee_guard_${side}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, 0.24 * S, 0.14 * S, 0.028 * S, 2, 2.55, 0.88)),
            matTrim
        );
        kneeGuard.position.set(0, -0.02 * S, 0.14 * S);
        kneeGuard.rotation.x = -0.12;
        leg.lowerAttachFrame.add(kneeGuard);

        const shinGreave = makeMesh(
            `shin_greave_${side}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.25 * S * (0.9 + 0.1 * armorBulk), L.lowerLegLen * 0.74, 0.29 * S, 0.034 * S, 2, 2.55, 0.88)),
            matArmor
        );
        shinGreave.position.set(sgn * 0.01 * S, -L.lowerLegLen * 0.50, 0.03 * S);
        leg.lowerAttachFrame.add(shinGreave);

        const calfVent = makeMesh(
            `calf_vent_${side}`,
            makeRecessedPanel(0.16 * S, 0.20 * S, 0.09 * S, 0.022 * S, 0.04 * S, 0.008 * S, { upAxis: '-z' }),
            matPanel
        );
        calfVent.position.set(0, -L.lowerLegLen * 0.46, -0.13 * S);
        leg.lowerAttachFrame.add(calfVent);

        const ankleGuard = makeMesh(
            `ankle_collar_${side}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.11 * S, 0.26 * S, 0.022 * S, 2, 2.55)),
            matPanel
        );
        ankleGuard.position.set(0, -L.lowerLegLen + 0.06 * S, 0.01 * S);
        leg.lowerAttachFrame.add(ankleGuard);

        // Hydraulic knee piston bridging thigh and shin cleanly
        buildTelescopingPiston(
            `knee_piston_${side}`,
            leg.upperBone,
            [0, -L.upperLegLen * 0.58, -0.11 * S],
            leg.lowerBone,
            [0, -L.lowerLegLen * 0.28, -0.11 * S],
            [0.030 * S, 0.017 * S],
            { cylinder: matFrame, rod: matChrome }
        );

        // Dual-toe heavy stabilizer foot planted flush at y = 0
        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        const footHost = footPivot || leg.lowerAttachFrame;
        const footBaseY = footPivot ? 0 : -L.lowerLegLen;

        const footCore = makeMesh(
            `foot_core_${side}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, L.soleH * 0.65, 0.34 * S, 0.022 * S, 2, 2.55)),
            matFrame
        );
        footCore.position.set(0, footBaseY - L.soleH * 0.35, 0.04 * S);
        footHost.add(footCore);

        const footSole = makeMesh(
            `foot_sole_${side}`,
            makeRoundedBox(0.32 * S, L.soleH * 0.42, 0.42 * S, 0.016 * S, 2, 2.55),
            matRubber
        );
        footSole.position.set(0, footBaseY - L.soleH * 0.79, 0.06 * S);
        footHost.add(footSole);

        for (const tSgn of [-1, 1]) {
            const toe = makeMesh(
                `foot_toe_${side}_${tSgn > 0 ? 'in' : 'out'}`,
                bakeConvexEdgeHighlight(makeRoundedBox(0.125 * S, L.soleH * 0.72, 0.20 * S, 0.02 * S, 2, 2.55, 0.85)),
                matArmor
            );
            toe.position.set(tSgn * 0.085 * S, footBaseY - L.soleH * 0.62, 0.22 * S);
            footHost.add(toe);
        }

        const heelSpur = makeMesh(
            `foot_heel_${side}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, L.soleH * 0.66, 0.16 * S, 0.02 * S, 2, 2.55)),
            matPanel
        );
        heelSpur.position.set(0, footBaseY - L.soleH * 0.64, -0.15 * S);
        footHost.add(heelSpur);

        return leg;
    };

    buildMechLeg('l');
    buildMechLeg('r');

    // ---- 4. Waist Column & Heavy Armored Torso + Recessed Cockpit Bay ----
    const waistCore = makeMesh(
        'mech_waist_core',
        bakeConvexEdgeHighlight(makeRoundedBox(L.waistW, 0.26 * S, L.waistD, 0.03 * S, 2, 2.55)),
        matFrame
    );
    waistCore.position.set(0, 0.13 * S, 0);
    torsoPivot.add(waistCore);

    for (const sgn of [-1, 1]) {
        makeStrutBetween(
            `waist_piston_${sgn > 0 ? 'l' : 'r'}`,
            [sgn * (L.waistW * 0.44), 0.02 * S, 0.10 * S],
            [sgn * (L.waistW * 0.50), 0.28 * S, 0.12 * S],
            [0.028 * S, 0.022 * S],
            matChrome,
            { parent: torsoPivot }
        );
    }

    const chestCenterY = toUpperTorsoY(L.torsoH * 0.60);
    const chestHull = markNamedPart(makeMesh(
        'mech_chest_hull',
        bakeConvexEdgeHighlight(makeRoundedBox(L.torsoW, L.torsoH * 0.74, L.torsoD, 0.048 * S, 2, 2.55, 1.12)),
        matArmor
    ));
    chestHull.position.set(0, chestCenterY, 0);
    upperTorsoHost.add(chestHull);

    // Recessed chest cockpit bay (seat + sticks + HUD strictly in front of pilot seat)
    const cockpitBay = makeMesh(
        'mech_cockpit_bay',
        makeRecessedPanel(0.42 * S, 0.36 * S, 0.24 * S, 0.036 * S, 0.16 * S, 0.012 * S, { upAxis: '+z' }),
        matFrame
    );
    cockpitBay.position.set(0, chestCenterY - 0.01 * S, L.torsoD * 0.5 - 0.07 * S);
    upperTorsoHost.add(cockpitBay);

    const pilotSeat = makeMesh(
        'cockpit_pilot_seat',
        makeRoundedBox(0.20 * S, 0.22 * S, 0.12 * S, 0.02 * S, 2, 2.5),
        matPanel
    );
    pilotSeat.position.set(0, chestCenterY - 0.04 * S, L.torsoD * 0.5 - 0.12 * S);
    upperTorsoHost.add(pilotSeat);

    // HUD screen strictly IN FRONT of pilotSeat (seatMaxZ = torsoD*0.5 - 0.06*S; hudZ >= seatMaxZ + 0.04*S)
    const hudConsole = makeMesh(
        'cockpit_hud_console',
        makeRoundedBox(0.26 * S, 0.11 * S, 0.04 * S, 0.008 * S, 1, 2.5),
        matFrame
    );
    hudConsole.position.set(0, chestCenterY - 0.09 * S, L.torsoD * 0.5 + 0.01 * S);
    hudConsole.rotation.x = -0.35;
    upperTorsoHost.add(hudConsole);
    mountSurfaceDecal('decal_hud_screen', hudConsole, decalHud, [0.22 * S, 0.09 * S], {
        face: '+z',
        surfaceOffset: 0.004,
        conformToSurface: false
    });

    // Articulated chest cockpit hatch (hinged at top edge, opens upward -X)
    const cockpitPivot = markNamedPart(mountPivotAtLocal(
        'cockpit_pivot',
        upperTorsoHost,
        [0, chestCenterY + 0.18 * S, L.torsoD * 0.5 + 0.045 * S],
        { role: 'cockpit_hatch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-75, 0] } }
    ));
    const cockpitHatchOffset = makeOffsetGroup(cockpitPivot, 'cockpit_hatch_offset', { rot: [-openAmount * 1.15, 0, 0] });
    const cockpitHatch = makeMesh(
        'mech_cockpit_hatch',
        bakeConvexEdgeHighlight(makeRoundedBox(0.44 * S, 0.36 * S, 0.08 * S, 0.026 * S, 2, 2.55)),
        matArmor
    );
    cockpitHatch.position.set(0, -0.18 * S, 0.02 * S);
    cockpitHatchOffset.add(cockpitHatch);

    const hatchSensorSlit = makeMesh(
        'cockpit_hatch_slit',
        makeRoundedBox(0.22 * S, 0.045 * S, 0.04 * S, 0.008 * S, 1, 2.5),
        matGlow,
        false
    );
    hatchSensorSlit.position.set(0, -0.06 * S, 0.058 * S);
    cockpitHatchOffset.add(hatchSensorSlit);

    mountSurfaceDecal('decal_chest_plate', cockpitHatch, decalChest, [0.34 * S, 0.17 * S], {
        face: '+z',
        surfaceOffset: 0.0045,
        offsetUV: [0, -0.045 * S],
        conformToSurface: 'auto'
    });

    // Side chest armor intakes & collar cowl
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const intake = makeMesh(
            `chest_intake_${tag}`,
            makeRecessedPanel(0.16 * S, 0.18 * S, 0.26 * S, 0.024 * S, 0.05 * S, 0.01 * S, { upAxis: sgn > 0 ? '+x' : '-x' }),
            matPanel
        );
        intake.position.set(sgn * (L.torsoW * 0.46), chestCenterY + 0.05 * S, 0.04 * S);
        upperTorsoHost.add(intake);

        const chestTrimBar = makeMesh(
            `chest_trim_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.24 * S, 0.10 * S, 0.018 * S, 2, 2.55)),
            matTrim
        );
        chestTrimBar.position.set(sgn * (0.31 * S), chestCenterY + 0.02 * S, L.torsoD * 0.48);
        upperTorsoHost.add(chestTrimBar);
    }

    const collarGuard = makeMesh(
        'mech_collar_guard',
        bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.13 * S, 0.48 * S, 0.028 * S, 2, 2.55)),
        matPanel
    );
    collarGuard.position.set(0, toUpperTorsoY(L.torsoH - 0.02 * S), -0.02 * S);
    upperTorsoHost.add(collarGuard);

    // Solid neck column preventing HEAD_DETACHED_NECK_GAP
    const neckGeo = makeLatheProfile([[0, 0], [0.13 * S, 0], [0.115 * S, 0.18 * S], [0, 0.18 * S]], 12);
    const neckCol = makeMesh('mech_neck_column', neckGeo, matFrame);
    neckCol.position.set(0, toUpperTorsoY(L.torsoH - 0.05 * S), 0);
    upperTorsoHost.add(neckCol);
    neckGeo.dispose();

    // ---- 5. Armored Combat Mech Head (22-28% height ratio, HelmetShell + Visor + Asymmetric Comms/Optics) ----
    const headCenterY = L.headH * 0.46;
    const innerCranium = makeMesh('mech_head_core', makeVinylHead(L.headH * 0.88, 18), matFrame);
    innerCranium.position.set(0, headCenterY, 0);
    headPivot.add(innerCranium);

    const helmCfg = {
        style: 'combat_helm',
        expand: 0.055 * S,
        crownExpand: 0.04 * S,
        sideExpand: 0.04 * S,
        backExpand: 0.05 * S,
        wallThick: 0.032 * S,
        faceOpenHalfWDeg: 56,
        faceTopElevDeg: 22,
        faceBotElevDeg: -26,
        chinGuard: false,
        crownRidge: 0.035 * S,
        browPeak: 0.032 * S
    };
    const helmShell = markNamedPart(makeMesh(
        'mech_helmet_shell',
        bakeConvexEdgeHighlight(makeHelmetShell(L.headH, helmCfg), 0.10),
        matArmor
    ));
    helmShell.position.set(0, headCenterY, 0);
    headPivot.add(helmShell);

    const helmVisor = makeMesh(
        'mech_helmet_visor',
        makeHelmetVisor(L.headH, { ...helmCfg, visorStyle: 'tactical_armored' }),
        matGlass,
        false
    );
    helmVisor.position.set(0, headCenterY, 0);
    headPivot.add(helmVisor);

    const opticBar = makeMesh(
        'mech_visor_optic_core',
        makeRoundedBox(L.headH * 0.56, L.headH * 0.13, 0.06 * S, 0.014 * S, 2, 2.5),
        matGlow,
        false
    );
    opticBar.position.set(0, headCenterY + L.headH * 0.02, L.headH * 0.40);
    headPivot.add(opticBar);

    const chinPlate = makeMesh(
        'mech_chin_guard',
        bakeConvexEdgeHighlight(makeRoundedBox(L.headH * 0.48, L.headH * 0.22, L.headH * 0.26, 0.024 * S, 2, 2.55)),
        matPanel
    );
    chinPlate.position.set(0, headCenterY - L.headH * 0.28, L.headH * 0.34);
    headPivot.add(chinPlate);

    // Iconic mecha V-fin crest on brow
    const vFinPts = [[0, 0], [0.26 * S, 0.15 * S], [0.24 * S, 0.19 * S], [0, 0.07 * S], [-0.24 * S, 0.19 * S], [-0.26 * S, 0.15 * S]];
    const vFin = makeMesh(
        'mech_v_fin_crest',
        bakeConvexEdgeHighlight(makeBeveledExtrude(vFinPts, 0.032 * S, 0.008 * S, { axis: 'z' })),
        matTrim
    );
    vFin.position.set(0, headCenterY + L.headH * 0.24, L.headH * 0.46);
    vFin.rotation.x = -0.18;
    headPivot.add(vFin);

    // Hero Asymmetry on Head: Left comms whip antenna + Right optical rangefinder pod
    const earL = makeMesh('mech_head_ear_l', bakeConvexEdgeHighlight(makeRoundedBox(0.09 * S, 0.18 * S, 0.18 * S, 0.02 * S, 2, 2.55)), matPanel);
    earL.position.set(L.headH * 0.53, headCenterY, -0.02 * S);
    headPivot.add(earL);

    const commsMast = makeMesh('mech_head_antenna_l', makeRoundedBox(0.026 * S, 0.42 * S, 0.026 * S, 0.006 * S, 1, 2.5), matChrome);
    commsMast.position.set(L.headH * 0.55, headCenterY + 0.22 * S, -0.06 * S);
    commsMast.rotation.x = -0.16;
    headPivot.add(commsMast);

    const rangefinderR = makeMesh('mech_head_rangefinder_r', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.16 * S, 0.24 * S, 0.022 * S, 2, 2.55)), matTrim);
    rangefinderR.position.set(-L.headH * 0.53, headCenterY + 0.03 * S, 0.04 * S);
    headPivot.add(rangefinderR);

    const rangeLens = makeMesh('mech_rangefinder_lens', makeRoundedBox(0.06 * S, 0.06 * S, 0.03 * S, 0.008 * S, 1, 2.5), matGlow, false);
    rangeLens.position.set(-L.headH * 0.53, headCenterY + 0.03 * S, 0.16 * S);
    headPivot.add(rangeLens);

    // ---- 6. Articulated Heavy Pauldrons (Clear of head_pivot -> zero MECH_PAULDRON_HEAD_CLIP) ----
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pPivot = markNamedPart(mountPivotAtLocal(
            `pauldron_${tag}_pivot`,
            upperTorsoHost,
            [sgn * (L.shoulderHalfW + 0.02 * S), toUpperTorsoY(L.shoulderLocalY + 0.10 * S), 0],
            { role: 'pauldron_hinge', order: 'XYZ', axes: ['z'], limitsDeg: { z: sgn > 0 ? [-6, 36] : [-36, 6] } }
        ));
        const pBlock = makeMesh(
            `pauldron_armor_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S * armorBulk, 0.30 * S, 0.46 * S, 0.04 * S, 2, 2.55, 0.86)),
            matArmor
        );
        pBlock.position.set(sgn * (0.14 * S * armorBulk), 0.02 * S, 0);
        pBlock.rotation.z = -sgn * 0.16;
        pPivot.add(pBlock);

        const pCap = makeMesh(
            `pauldron_trim_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S * armorBulk, 0.09 * S, 0.36 * S, 0.02 * S, 2, 2.55)),
            matTrim
        );
        pCap.position.set(sgn * (0.13 * S * armorBulk), 0.18 * S, 0);
        pCap.rotation.z = -sgn * 0.16;
        pPivot.add(pCap);

        const pVent = makeMesh(
            `pauldron_vent_${tag}`,
            makeRecessedPanel(0.08 * S, 0.14 * S, 0.24 * S, 0.018 * S, 0.035 * S, 0.008 * S, { upAxis: sgn > 0 ? '+x' : '-x' }),
            matPanel
        );
        pVent.position.set(sgn * (0.29 * S * armorBulk), -0.02 * S, 0);
        pPivot.add(pVent);
    }

    // ---- 7. Articulated Arms + Left Reactive Buckler Shield + Right Twin-Rail Electromagnetic Railgun ----
    const buildMechArm = (side) => {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`mech_arm_${side}`, matFrame, {
            upperLen: L.upperArmLen,
            lowerLen: L.lowerArmLen,
            rTop: 0.085 * S,
            rJoint: 0.075 * S,
            rEnd: 0.068 * S,
            radialSeg: 10,
            origin: [sgn * L.shoulderHalfW, toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 12,
            lowerBendXDeg: -14,
            upperBoneName: `arm_${side}_pivot`,
            lowerBoneName: `forearm_${side}_pivot`,
            isLeg: false,
            parent: upperTorsoHost
        });
        registerJoint(arm.upperBone, { ...arm.jointSpecs.upper, limitsDeg: { x: [-95, 45], y: [-35, 35], z: sgn > 0 ? [-10, 75] : [-75, 10] } });
        registerJoint(arm.lowerBone, { ...arm.jointSpecs.lower, limitsDeg: { x: [-110, 0] } });

        const bicepArmor = makeMesh(
            `bicep_armor_${side}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, L.upperArmLen * 0.72, 0.22 * S, 0.028 * S, 2, 2.55)),
            matArmor
        );
        bicepArmor.position.set(sgn * 0.01 * S, -L.upperArmLen * 0.48, 0);
        arm.upperAttachFrame.add(bicepArmor);

        const elbowDrumGeo = makeLatheProfile([[0, -0.095 * S], [0.082 * S, -0.095 * S], [0.082 * S, 0.095 * S], [0, 0.095 * S]], 12);
        elbowDrumGeo.rotateZ(Math.PI * 0.5);
        const elbowDrum = makeMesh(`elbow_drum_${side}`, elbowDrumGeo, matFrame);
        arm.lowerAttachFrame.add(elbowDrum);
        elbowDrumGeo.dispose();

        const gauntlet = makeMesh(
            `forearm_gauntlet_${side}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, L.lowerArmLen * 0.78, 0.24 * S, 0.03 * S, 2, 2.55, 0.90)),
            matArmor
        );
        gauntlet.position.set(sgn * 0.015 * S, -L.lowerArmLen * 0.50, 0.01 * S);
        arm.lowerAttachFrame.add(gauntlet);

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot || arm.lowerAttachFrame, matFrame, {
            lowerArmLen: L.lowerArmLen,
            endRestRot: arm.endRestRot,
            scale: S * 1.15
        });

        return { arm, mitten };
    };

    const leftArmData = buildMechArm('l');
    const rightArmData = buildMechArm('r');

    // Left Arm: Heavy Sloped Reactive Buckler Shield with 512px Emblem Decal
    const shieldGroup = makeGroup('mech_left_shield_group');
    shieldGroup.position.set(0.16 * S, -L.lowerArmLen * 0.48, 0.06 * S);
    leftArmData.arm.lowerAttachFrame.add(shieldGroup);

    const shieldMount = makeMesh('shield_bracket', makeRoundedBox(0.10 * S, 0.16 * S, 0.16 * S, 0.016 * S, 1, 2.5), matFrame);
    shieldMount.position.set(-0.04 * S, 0, 0);
    shieldGroup.add(shieldMount);

    const shieldMain = markNamedPart(makeMesh(
        'mech_reactive_shield',
        bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, 0.76 * S, 0.46 * S, 0.026 * S, 2, 2.55)),
        matArmor
    ));
    shieldMain.position.set(0.04 * S, -0.04 * S, 0.02 * S);
    shieldGroup.add(shieldMain);

    const shieldTrimTop = makeMesh('shield_trim_top', bakeConvexEdgeHighlight(makeRoundedBox(0.105 * S, 0.10 * S, 0.48 * S, 0.018 * S, 2, 2.55)), matTrim);
    shieldTrimTop.position.set(0.045 * S, 0.30 * S, 0.02 * S);
    shieldGroup.add(shieldTrimTop);

    const shieldTrimBot = makeMesh('shield_trim_bot', bakeConvexEdgeHighlight(makeRoundedBox(0.105 * S, 0.10 * S, 0.44 * S, 0.018 * S, 2, 2.55)), matPanel);
    shieldTrimBot.position.set(0.045 * S, -0.38 * S, 0.02 * S);
    shieldGroup.add(shieldTrimBot);

    mountSurfaceDecal('decal_shield_crest', shieldMain, decalShield, [0.36 * S, 0.36 * S], {
        face: '+x',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto'
    });

    // Right Arm: Heavy Twin-Rail Electromagnetic Railgun (oriented forward along +Z, clear of head & pauldron)
    const railMount = makeGroup('mech_railgun_mount');
    railMount.position.set(-0.15 * S, -L.lowerArmLen * 0.54, 0.08 * S);
    railMount.rotation.x = 0.24; // levels barrel forward horizontally against -14deg forearm bend
    rightArmData.arm.lowerAttachFrame.add(railMount);

    const railReceiver = markNamedPart(makeMesh(
        'railgun_receiver',
        bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.28 * S, 0.68 * S, 0.03 * S, 2, 2.55)),
        matPanel
    ));
    railReceiver.position.set(-0.04 * S, 0, 0.10 * S);
    railMount.add(railReceiver);

    const railCapacitor = makeMesh(
        'railgun_capacitor_pack',
        bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.20 * S, 0.44 * S, 0.022 * S, 2, 2.55)),
        matArmor
    );
    railCapacitor.position.set(-0.16 * S, 0.02 * S, 0.02 * S);
    railMount.add(railCapacitor);

    const railRecoilPivot = markNamedPart(mountPivotAtLocal(
        'railgun_recoil_pivot',
        railMount,
        [-0.04 * S, 0.01 * S, 0.40 * S],
        { role: 'barrel_recoil', kind: 'prismatic_slide', axes: ['z'], limitsMeters: { z: [-0.18 * S, 0] } }
    ));

    // Upper & lower parallel electromagnetic accelerator rails
    for (const ySgn of [-1, 1]) {
        const railBar = makeMesh(
            `railgun_rail_${ySgn > 0 ? 'top' : 'bot'}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.10 * S, 0.072 * S, L.railLen, 0.014 * S, 2, 2.55)),
            matFrame
        );
        railBar.position.set(0, ySgn * 0.078 * S, L.railLen * 0.48);
        railRecoilPivot.add(railBar);

        const railShroud = makeMesh(
            `railgun_shroud_${ySgn > 0 ? 'top' : 'bot'}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.13 * S, 0.055 * S, L.railLen * 0.56, 0.014 * S, 2, 2.55)),
            matArmor
        );
        railShroud.position.set(0, ySgn * 0.115 * S, L.railLen * 0.30);
        railRecoilPivot.add(railShroud);
    }

    // Central plasma acceleration channel + glowing magnetic induction coils
    const railCore = makeMesh(
        'railgun_plasma_channel',
        makeRoundedBox(0.045 * S, 0.045 * S, L.railLen * 0.90, 0.01 * S, 1, 2.5),
        matGlow,
        false
    );
    railCore.position.set(0, 0, L.railLen * 0.46);
    railRecoilPivot.add(railCore);

    for (let i = 0; i < 4; i++) {
        const coilZ = (0.18 + i * 0.28) * S;
        const coil = makeMesh(
            `railgun_coil_${i + 1}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.15 * S, 0.21 * S, 0.055 * S, 0.012 * S, 1, 2.5)),
            i % 2 === 0 ? matChrome : matTrim
        );
        coil.position.set(0, 0, coilZ);
        railRecoilPivot.add(coil);
    }

    const muzzleBrake = makeMesh(
        'railgun_muzzle_brake',
        bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.24 * S, 0.12 * S, 0.018 * S, 2, 2.55)),
        matFrame
    );
    muzzleBrake.position.set(0, 0, L.railLen + 0.02 * S);
    railRecoilPivot.add(muzzleBrake);

    // ---- 8. Jump-Jet Reactor Backpack + Articulated Thrusters + Optional 6-Tube Dorsal Missile Pods ----
    const packY = toUpperTorsoY(L.torsoH * 0.58);
    const packZ = -L.torsoD * 0.5 - L.packD * 0.42;
    const backpack = markNamedPart(makeMesh(
        'mech_reactor_backpack',
        bakeConvexEdgeHighlight(makeRoundedBox(L.packW, L.packH, L.packD, 0.042 * S, 2, 2.55, 0.92)),
        matPanel
    ));
    backpack.position.set(0, packY, packZ);
    upperTorsoHost.add(backpack);

    const reactorCoreGrate = makeMesh(
        'backpack_reactor_vent',
        makeRecessedPanel(0.32 * S, 0.26 * S, 0.10 * S, 0.03 * S, 0.045 * S, 0.01 * S, { upAxis: '-z' }),
        matArmor
    );
    reactorCoreGrate.position.set(0, packY + 0.04 * S, packZ - L.packD * 0.46);
    upperTorsoHost.add(reactorCoreGrate);

    const reactorGlow = makeMesh(
        'backpack_reactor_core',
        makeRoundedBox(0.20 * S, 0.14 * S, 0.04 * S, 0.01 * S, 1, 2.5),
        matGlow,
        false
    );
    reactorGlow.position.set(0, packY + 0.04 * S, packZ - L.packD * 0.50);
    upperTorsoHost.add(reactorGlow);

    const thrusterPivots = {};
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const tPivot = markNamedPart(mountPivotAtLocal(
            `thruster_${tag}_pivot`,
            upperTorsoHost,
            [sgn * (L.packW * 0.34), packY - L.packH * 0.42, packZ - 0.04 * S],
            { role: 'thruster_gimbal', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-20, 35] } }
        ));
        thrusterPivots[tag] = tPivot;

        const nozzleGeo = makeLatheProfile([
            [0, 0.02 * S],
            [0.08 * S, 0.02 * S],
            [0.12 * S, -0.18 * S],
            [0.095 * S, -0.20 * S],
            [0, -0.16 * S]
        ], 14);
        const nozzle = makeMesh(`thruster_nozzle_${tag}`, nozzleGeo, matFrame);
        nozzle.rotation.x = 0.24;
        tPivot.add(nozzle);
        nozzleGeo.dispose();

        const thrusterCoreGeo = makeLatheProfile([[0, -0.06 * S], [0.072 * S, -0.06 * S], [0.065 * S, -0.17 * S], [0, -0.17 * S]], 10);
        const thrusterCore = makeMesh(`thruster_glow_${tag}`, thrusterCoreGeo, matGlow, false);
        thrusterCore.rotation.x = 0.24;
        tPivot.add(thrusterCore);
        thrusterCoreGeo.dispose();
    }

    if (hasMissilePods) {
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const podX = sgn * (L.packW * 0.54 + 0.06 * S);
            const podY = packY + L.packH * 0.52;
            const podZ = packZ + 0.04 * S;

            makeStrutBetween(
                `missile_pylon_${tag}`,
                [sgn * (L.packW * 0.38), packY + L.packH * 0.26, packZ],
                [podX, podY - 0.06 * S, podZ],
                [0.042 * S, 0.036 * S],
                matFrame,
                { parent: upperTorsoHost }
            );

            const podBox = makeMesh(
                `missile_pod_${tag}`,
                makeRecessedPanel(0.28 * S, 0.24 * S, 0.34 * S, 0.03 * S, 0.07 * S, 0.012 * S, { upAxis: '+z' }),
                matArmor
            );
            podBox.position.set(podX, podY, podZ);
            upperTorsoHost.add(podBox);

            const podCap = makeMesh(
                `missile_pod_cap_${tag}`,
                bakeConvexEdgeHighlight(makeRoundedBox(0.30 * S, 0.055 * S, 0.36 * S, 0.012 * S, 1, 2.5)),
                matTrim
            );
            podCap.position.set(podX, podY + 0.13 * S, podZ);
            upperTorsoHost.add(podCap);

            for (let row = 0; row < 2; row++) {
                for (let col = 0; col < 3; col++) {
                    const mGeo = makeLatheProfile([[0, 0], [0.028 * S, 0], [0.026 * S, 0.045 * S], [0, 0.075 * S]], 8);
                    mGeo.rotateX(Math.PI * 0.5);
                    const warhead = makeMesh(`missile_tip_${tag}_${row}_${col}`, mGeo, matTrim);
                    warhead.position.set(
                        podX + (col - 1) * 0.072 * S,
                        podY + (row === 0 ? 0.045 : -0.045) * S,
                        podZ + 0.11 * S
                    );
                    upperTorsoHost.add(warhead);
                    mGeo.dispose();
                }
            }
        }
    }

    // ---- 9. Standard Sockets, Role Sockets & Analytical Colliders ----
    if (rightArmData.mitten) {
        addSocket('hand_r', rightArmData.mitten.host, rightArmData.mitten.gripLocalPos, rightArmData.arm.handSocketForwardRot, {
            accepts: ['weapon_melee', 'weapon_ranged', 'tool'],
            tagRotOffsets: { weapon_ranged: [-Math.PI / 2, 0, 0] }
        });
    }
    if (leftArmData.mitten) {
        addSocket('hand_l', leftArmData.mitten.host, leftArmData.mitten.gripLocalPos, leftArmData.arm.handSocketForwardRot, {
            accepts: ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: { shield: [-Math.PI / 2, 0, 0] }
        });
    }
    addSocket('head_top', headPivot, [0, L.headH * 0.96, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headH * 0.52, headRz: L.headH * 0.54, hairCrownExpand: 0 }
    });
    addSocket('back_mount', upperTorsoHost, [0, packY, packZ - L.packD * 0.52], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth: armorBulk, pauldronsTier: 3, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('shoulder_mount_r', upperTorsoHost, [-L.shoulderHalfW - 0.14 * S, toUpperTorsoY(L.shoulderLocalY + 0.26 * S), 0], [0, 0, 0], {
        accepts: ['weapon_ranged']
    });
    addSocket('thruster_fx_1', thrusterPivots.l, [0, -0.22 * S, -0.06 * S], [0.24, 0, 0], { accepts: ['vfx_thruster'] });
    addSocket('thruster_fx_2', thrusterPivots.r, [0, -0.22 * S, -0.06 * S], [0.24, 0, 0], { accepts: ['vfx_thruster'] });
    addSocket('custom_railgun_muzzle', railRecoilPivot, [0, 0, L.railLen + 0.10 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });

    addAutoCollider(animGroup, { name: 'col_mech_body', type: 'capsule', parentNode: animGroup, layer: 'character' });
    addAutoCollider(chestHull, { name: 'col_mech_torso', type: 'box', parentNode: upperTorsoHost, layer: 'character' });
    addAutoCollider(railRecoilPivot, { name: 'col_mech_railgun', type: 'box', parentNode: railRecoilPivot, layer: 'equipment' });

    const totalLegLen = L.upperLegLen + L.lowerLegLen + L.soleH;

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