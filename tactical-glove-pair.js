// Asset: tactical_glove_pair | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Sculpted tactical combat glove pair with molded carbon knuckle armor, articulated fingers, hinged Velcro cuff straps, and asymmetric comms pod + carabiner.

export const meta = {
    id: 'tactical_glove_pair',
    name: 'Tactical Glove Pair',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'handheld_showcase',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_hands', 'hinged_wrist_strap', 'tactical_comms'],
    sceneTags: ['gloves', 'tactical', 'wearable', 'military', 'scifi_trooper', 'armor'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'tactical_black', options: ['tactical_black', 'coyote_tan', 'ranger_olive', 'arctic_ops'] },
        fitClearance: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.15, step: 0.05 },
        cuffRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.3, step: 0.05 },
        hasKnuckleArmor: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Spec-Ops Black', values: { colorway: 'tactical_black', fitClearance: 1.0, cuffRatio: 1.0, hasKnuckleArmor: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Recon Lightweight', values: { colorway: 'ranger_olive', fitClearance: 0.9, cuffRatio: 0.85, hasKnuckleArmor: false, openAmount: 0.0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Assault Tan', values: { colorway: 'coyote_tan', fitClearance: 1.15, cuffRatio: 1.3, hasKnuckleArmor: true, openAmount: 0.2, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Night-Ops Active', values: { colorway: 'tactical_black', fitClearance: 1.05, cuffRatio: 1.1, hasKnuckleArmor: true, openAmount: 0.6, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Arctic Patrol', values: { colorway: 'arctic_ops', fitClearance: 0.95, cuffRatio: 1.2, hasKnuckleArmor: false, openAmount: 0.4, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['tactical_nvg_helmet', 'modular_plate_carrier', 'combat_utility_belt', 'tactical_knee_pads'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, lodSeg, strictLayout,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeTaperedTube, makeLoftSurface, makeRecessedPanel,
        makeCanvasDecal, mountSurfaceDecal,
        inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['tactical_black', 'coyote_tan', 'ranger_olive', 'arctic_ops'], 'tactical_black');
    const fitClearance = clamp(options.fitClearance, 0.9, 1.15, 1.0);
    const cuffRatio = clamp(options.cuffRatio, 0.85, 1.3, 1.0);
    const hasKnuckleArmor = options.hasKnuckleArmor !== undefined ? Boolean(options.hasKnuckleArmor) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, fitClearance, cuffRatio, hasKnuckleArmor, openAmount, nightMode, scale: S });

    const PALETTES = {
        tactical_black: { fabric: '#363C44', leather: '#4B443E', grip: '#252930', armor: '#2C3138', hardware: '#7E8894', accent: '#FF9E2C' },
        coyote_tan: { fabric: '#9E815B', leather: '#6E5538', grip: '#3C352E', armor: '#5A4A36', hardware: '#6C737D', accent: '#00E5FF' },
        ranger_olive: { fabric: '#4A5D46', leather: '#524739', grip: '#2A2F29', armor: '#354034', hardware: '#7A838E', accent: '#FF9E2C' },
        arctic_ops: { fabric: '#D8E0E8', leather: '#7C8794', grip: '#39414C', armor: '#535D6B', hardware: '#9AA6B4', accent: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.tactical_black;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('face_wear', { fitClearance, buildWidth: roleProfile.hostBuildWidth });
    const fitMul = Math.max(0.9, Math.min(1.18, fitClearance * (clr.templeHalfW ? 1.0 : 1.0)));

    const L = strictLayout({
        S,
        fitMul,
        pairHalfGap: 0.115 * S * fitMul,
        cuffH: 0.095 * S * cuffRatio,
        cuffW: 0.106 * S * fitMul,
        cuffD: 0.064 * S * fitMul,
        palmH: 0.125 * S,
        palmW: 0.126 * S * fitMul,
        palmD: 0.052 * S * fitMul,
        strapH: 0.032 * S,
        strapThick: 0.010 * S,
        rFingerBase: 0.0155 * S * fitMul,
        rThumbBase: 0.0185 * S * fitMul,
        rCarabiner: 0.0045 * S,
        openAngleRad: openAmount * 0.92,
        curlRelax: openAmount * 0.24
    });

    const matFabric = makeMat('mat_glove_fabric', 'primary_surface', {
        color: pal.fabric, roughness: 0.78, metalness: 0.04, microTexture: true, microKind: 'cloth_fold', weathering: 'subtle'
    });
    const matLeather = makeMat('mat_glove_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.70, metalness: 0.05, microTexture: true, microKind: 'leather', weathering: 'subtle'
    });
    const matGrip = makeMat('mat_glove_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'knurled_grip'
    });
    const matArmor = makeMat('mat_glove_armor', 'metal_hardware', {
        color: pal.armor, roughness: 0.34, metalness: 0.44, hdrMetalness: 0.78, microTexture: true, microKind: 'carbon_weave'
    });
    const matHardware = makeMat('mat_glove_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matEmissive = makeMat('mat_glove_emissive', 'emissive_core', {
        color: pal.accent, roughness: 0.14, metalness: 0.10,
        emissive: pal.accent, emissiveIntensity: nightMode ? 1.45 : 0.20,
        dayEmissive: pal.accent, dayEmissiveIntensity: 0.20,
        nightEmissive: pal.accent, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matBackhandDecal = makeCanvasDecal('mat_glove_stencil', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = 'rgba(235, 240, 246, 0.85)';
        ctx.lineWidth = 8;
        ctx.beginPath();
        ctx.moveTo(w * 0.18, h * 0.62);
        ctx.lineTo(w * 0.50, h * 0.28);
        ctx.lineTo(w * 0.82, h * 0.62);
        ctx.stroke();
        ctx.strokeStyle = pal.accent;
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.moveTo(w * 0.28, h * 0.76);
        ctx.lineTo(w * 0.50, h * 0.52);
        ctx.lineTo(w * 0.72, h * 0.76);
        ctx.stroke();
        ctx.fillStyle = 'rgba(235, 240, 246, 0.90)';
        ctx.font = 'bold 28px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('TAC-04', w * 0.5, h * 0.94, w * 0.84);
    }, { size: 256, roughness: 0.62, metalness: 0.04, transparent: true, alphaTest: 0.25 });

    const matCommsDecal = makeCanvasDecal('mat_glove_comms_ui', (ctx, w, h) => {
        ctx.fillStyle = '#0D151D';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.accent;
        ctx.lineWidth = 6;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = pal.accent;
        ctx.fillRect(24, 34, w * 0.42, 16);
        ctx.fillStyle = '#58F5A8';
        ctx.fillRect(24, 62, w * 0.68, 12);
        ctx.fillRect(24, 84, w * 0.52, 12);
        ctx.fillStyle = '#E6F4FF';
        ctx.font = 'bold 30px monospace';
        ctx.textAlign = 'left';
        ctx.fillText('SYNC 98%', 24, 140, w - 48);
        ctx.font = 'bold 22px monospace';
        ctx.fillStyle = pal.accent;
        ctx.fillText('CH-07 OK', 24, 178, w - 48);
    }, {
        width: 256, height: 200, roughness: 0.16, metalness: 0.08, transparent: false,
        emissive: pal.accent, emissiveIntensity: nightMode ? 0.95 : 0.22,
        dayEmissive: pal.accent, dayEmissiveIntensity: 0.22,
        nightEmissive: pal.accent, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.tactical_black;
        if (matByName.mat_glove_fabric) matByName.mat_glove_fabric.color.set(p.fabric);
        if (matByName.mat_glove_leather) matByName.mat_glove_leather.color.set(p.leather);
        if (matByName.mat_glove_grip) matByName.mat_glove_grip.color.set(p.grip);
        if (matByName.mat_glove_armor) matByName.mat_glove_armor.color.set(p.armor);
        if (matByName.mat_glove_hardware) matByName.mat_glove_hardware.color.set(p.hardware);
        if (matByName.mat_glove_emissive) {
            matByName.mat_glove_emissive.color.set(p.accent);
            setDayEmissive(matByName.mat_glove_emissive, p.accent, 0.20);
            setNightEmissive(matByName.mat_glove_emissive, p.accent, 1.45);
        }
        if (matByName.mat_glove_comms_ui) {
            setDayEmissive(matByName.mat_glove_comms_ui, p.accent, 0.22);
            setNightEmissive(matByName.mat_glove_comms_ui, p.accent, 0.95);
        }
    });

    const gloveNodes = [];
    const segTube = lodSeg(10, 6);
    const segRad = lodSeg(8, 6);

    const fingerConfigs = [
        { name: 'index', xFrac: -0.34, len: 0.098 * S, rScale: 1.00, curlBase: 0.26, splay: -0.06 },
        { name: 'middle', xFrac: -0.11, len: 0.110 * S, rScale: 1.04, curlBase: 0.30, splay: -0.01 },
        { name: 'ring', xFrac: 0.13, len: 0.100 * S, rScale: 0.96, curlBase: 0.34, splay: 0.04 },
        { name: 'pinky', xFrac: 0.35, len: 0.080 * S, rScale: 0.84, curlBase: 0.38, splay: 0.10 }
    ];

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const glovePivot = markNamedPart(mountPivotAtLocal(`glove_${side}_pivot`, animGroup, [sgn * L.pairHalfGap, 0, 0], {
            role: 'wearable_glove', kind: 'rigid_pivot', order: 'YXZ',
            axes: ['x', 'y', 'z'], limitsDeg: { x: [-25, 25], y: [-35, 35], z: [-20, 20] }
        }));
        const gloveHost = makeOffsetGroup(glovePivot, `glove_${side}_pose_offset`, {
            rot: [0.06, -sgn * 0.22, -sgn * 0.04],
            pos: [0, 0, 0]
        });
        gloveNodes.push(glovePivot);

        const cuffPath = [
            [0, 0.004 * S, 0],
            [0, L.cuffH * 0.5, 0.002 * S],
            [0, L.cuffH + 0.012 * S, 0.003 * S]
        ];
        const cuffGeo = makeLoftSurface(cuffPath, [
            { t: 0.0, profile: 'rect', scaleX: L.cuffW * 0.54, scaleY: L.cuffD * 0.52 },
            { t: 0.55, profile: 'rect', scaleX: L.cuffW * 0.49, scaleY: L.cuffD * 0.48 },
            { t: 1.0, profile: 'rect', scaleX: L.palmW * 0.46, scaleY: L.palmD * 0.50 }
        ], { tubularSeg: lodSeg(8, 6), radialSeg: lodSeg(12, 8), normalHint: [1, 0, 0], binormalHint: [0, 0, 1] });
        const cuffMesh = markNamedPart(makeMesh(`cuff_shell_${side}`, cuffGeo, matFabric));
        gloveHost.add(cuffMesh);

        const cuffRim = makeMesh(`cuff_rim_${side}`, makeRoundedBox(L.cuffW * 1.08, 0.018 * S, L.cuffD * 1.08, 0.007 * S, 2, 2.4), matLeather);
        cuffRim.position.set(0, 0.011 * S, 0);
        gloveHost.add(cuffRim);

        const cuffLiner = makeMesh(`cuff_inner_liner_${side}`, makeRoundedBox(L.cuffW * 0.80, 0.022 * S, L.cuffD * 0.74, 0.006 * S, 2, 2.3), matGrip);
        cuffLiner.position.set(0, 0.006 * S, 0);
        gloveHost.add(cuffLiner);

        const pullLoop = makeMesh(`cuff_pull_loop_${side}`, makeTaperedTube([
            [-0.018 * S, 0.022 * S, -L.cuffD * 0.46],
            [-0.016 * S, 0.002 * S, -L.cuffD * 0.68],
            [0, -0.004 * S, -L.cuffD * 0.72],
            [0.016 * S, 0.002 * S, -L.cuffD * 0.68],
            [0.018 * S, 0.022 * S, -L.cuffD * 0.46]
        ], 0.0055 * S, segTube, segRad), matLeather);
        gloveHost.add(pullLoop);

        const strapY = L.cuffH * 0.52;
        const strapPivot = markNamedPart(mountPivotAtLocal(`strap_${side}_pivot`, gloveHost, [sgn * (L.cuffW * 0.50), strapY, L.cuffD * 0.34], {
            role: 'wrist_strap_hinge', kind: 'rigid_pivot', order: 'XYZ',
            axes: ['y'], limitsDeg: { y: side === 'l' ? [-75, 5] : [-5, 75] },
            defaultOpenRatio: openAmount
        }));
        const strapHost = makeOffsetGroup(strapPivot, `strap_${side}_open_offset`, {
            rot: [0, -sgn * L.openAngleRad, 0],
            pos: [0, 0, 0]
        });
        const strapLen = L.cuffW * 0.92;
        const strapBand = makeMesh(`wrist_strap_band_${side}`, makeRoundedBox(strapLen, L.strapH, L.strapThick, 0.004 * S, 2, 2.3), matLeather);
        strapBand.position.set(-sgn * strapLen * 0.46, 0, 0.012 * S);
        const strapTab = makeMesh(`wrist_strap_tab_${side}`, makeRoundedBox(0.032 * S, L.strapH * 1.12, L.strapThick * 1.45, 0.005 * S, 2, 2.4), matGrip);
        strapTab.position.set(-sgn * (strapLen * 0.88), 0, 0.015 * S);
        const strapKeeper = makeMesh(`wrist_strap_keeper_${side}`, makeRoundedBox(0.016 * S, L.strapH * 1.24, L.strapThick * 1.85, 0.004 * S, 2, 2.3), matHardware);
        strapKeeper.position.set(sgn * (L.cuffW * 0.48), strapY, L.cuffD * 0.34);
        strapHost.add(strapBand, strapTab);
        gloveHost.add(strapKeeper);

        const palmBotY = L.cuffH - 0.008 * S;
        const palmTopY = L.cuffH + L.palmH;
        const palmPath = [
            [0, palmBotY, 0.002 * S],
            [0, palmBotY + L.palmH * 0.52, 0.004 * S],
            [0, palmTopY, -0.002 * S]
        ];
        const palmGeo = makeLoftSurface(palmPath, [
            { t: 0.0, profile: 'rect', scaleX: L.palmW * 0.46, scaleY: L.palmD * 0.50 },
            { t: 0.55, profile: 'rect', scaleX: L.palmW * 0.52, scaleY: L.palmD * 0.52 },
            { t: 1.0, profile: 'rect', scaleX: L.palmW * 0.50, scaleY: L.palmD * 0.44 }
        ], { tubularSeg: lodSeg(8, 6), radialSeg: lodSeg(12, 8), normalHint: [1, 0, 0], binormalHint: [0, 0, 1] });
        const palmMesh = markNamedPart(makeMesh(`palm_body_${side}`, palmGeo, matFabric));
        gloveHost.add(palmMesh);

        const palmGripPad = makeMesh(`palm_grip_pad_${side}`, makeRoundedBox(L.palmW * 0.80, L.palmH * 0.58, 0.014 * S, 0.006 * S, 2, 2.4), matGrip);
        palmGripPad.position.set(-sgn * 0.004 * S, palmBotY + L.palmH * 0.62, -L.palmD * 0.48);
        const palmHeelPad = makeMesh(`palm_heel_pad_${side}`, makeRoundedBox(L.palmW * 0.62, L.palmH * 0.30, 0.016 * S, 0.007 * S, 2, 2.4), matLeather);
        palmHeelPad.position.set(sgn * 0.010 * S, palmBotY + L.palmH * 0.22, -L.palmD * 0.50);
        gloveHost.add(palmGripPad, palmHeelPad);

        const dorsalPanel = makeMesh(`dorsal_backhand_patch_${side}`, makeRoundedBox(L.palmW * 0.78, L.palmH * 0.54, 0.012 * S, 0.005 * S, 2, 2.3), matLeather);
        dorsalPanel.position.set(0, palmBotY + L.palmH * 0.46, L.palmD * 0.48);
        gloveHost.add(dorsalPanel);

        mountSurfaceDecal(`decal_stencil_${side}`, dorsalPanel, matBackhandDecal, [L.palmW * 0.52, L.palmH * 0.36], {
            face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: gloveHost
        });

        if (hasKnuckleArmor) {
            const knuckleShell = markNamedPart(makeMesh(`knuckle_shell_${side}`, makeRoundedBox(L.palmW * 0.96, 0.040 * S, 0.026 * S, 0.010 * S, 2, 2.5), matArmor));
            knuckleShell.position.set(0, palmTopY - 0.014 * S, L.palmD * 0.46);
            gloveHost.add(knuckleShell);

            const dorsalVent = makeMesh(`dorsal_armor_vent_${side}`, makeRecessedPanel(L.palmW * 0.54, 0.020 * S, 0.014 * S, 0.004 * S, 0.006 * S, 0.002 * S, { upAxis: '+z' }), matArmor);
            dorsalVent.position.set(0, palmTopY - 0.044 * S, L.palmD * 0.51);
            gloveHost.add(dorsalVent);

            const pipStrip = makeMesh(`knuckle_glow_pip_${side}`, makeRoundedBox(0.028 * S, 0.006 * S, 0.008 * S, 0.002 * S, 2, 2.2), matEmissive, false);
            pipStrip.position.set(sgn * (L.palmW * 0.24), palmTopY - 0.014 * S, L.palmD * 0.70);
            gloveHost.add(pipStrip);

            for (const [kIdx, fx] of [-0.33, -0.11, 0.12, 0.33].entries()) {
                const dome = makeMesh(`knuckle_dome_${kIdx + 1}_${side}`, makeRoundedBox(0.024 * S * L.fitMul, 0.024 * S, 0.018 * S, 0.008 * S, 2, 2.5), matArmor);
                dome.position.set(sgn * fx * L.palmW, palmTopY - 0.010 * S, L.palmD * 0.62);
                const rivet = makeMesh(`knuckle_rivet_${kIdx + 1}_${side}`, makeRoundedBox(0.007 * S, 0.007 * S, 0.008 * S, 0.002 * S, 1, 2.2), matHardware);
                rivet.position.set(sgn * fx * L.palmW, palmTopY - 0.030 * S, L.palmD * 0.62);
                gloveHost.add(dome, rivet);
            }
        }

        for (const fCfg of fingerConfigs) {
            const fx = sgn * fCfg.xFrac * L.palmW;
            const fLen = fCfg.len;
            const rF = L.rFingerBase * fCfg.rScale;
            const curl = Math.max(0.06, fCfg.curlBase - L.curlRelax);
            const y0 = palmTopY - 0.014 * S;
            const p0 = [fx, y0, 0.002 * S];
            const p1 = [fx + sgn * fCfg.splay * fLen * 0.4, y0 + fLen * 0.42, -fLen * curl * 0.32];
            const p2 = [fx + sgn * fCfg.splay * fLen * 0.8, y0 + fLen * 0.78, -fLen * curl * 0.92];
            const p3 = [fx + sgn * fCfg.splay * fLen, y0 + fLen * 1.02, -fLen * curl * 1.62];

            const fingerTube = makeMesh(`finger_${fCfg.name}_${side}`, makeTaperedTube([p0, p1, p2, p3], [rF * 1.06, rF * 0.98, rF * 0.88, rF * 0.74], segTube, segRad), matFabric);
            const tipCap = makeMesh(`finger_tip_${fCfg.name}_${side}`, makeRoundedBox(rF * 1.56, rF * 1.72, rF * 1.56, rF * 0.56, 2, 2.5), matGrip);
            tipCap.position.set(p3[0], p3[1] - rF * 0.22, p3[2] - rF * 0.14);
            tipCap.rotation.set(curl * 1.25, 0, 0);
            gloveHost.add(fingerTube, tipCap);

            if (hasKnuckleArmor) {
                const guard1 = makeMesh(`finger_guard1_${fCfg.name}_${side}`, makeRoundedBox(rF * 1.64, fLen * 0.24, rF * 0.76, 0.004 * S, 2, 2.4), matArmor);
                guard1.position.set(p1[0], p1[1], p1[2] + rF * 0.76);
                guard1.rotation.set(curl * 0.55, 0, 0);
                const guard2 = makeMesh(`finger_guard2_${fCfg.name}_${side}`, makeRoundedBox(rF * 1.44, fLen * 0.19, rF * 0.64, 0.0035 * S, 2, 2.4), matArmor);
                guard2.position.set(p2[0], p2[1], p2[2] + rF * 0.72);
                guard2.rotation.set(curl * 0.98, 0, 0);
                gloveHost.add(guard1, guard2);
            }
        }

        const tSgn = -sgn;
        const thumbBaseX = tSgn * (L.palmW * 0.44);
        const thumbBaseY = palmBotY + L.palmH * 0.42;
        const tCurl = Math.max(0.08, 0.30 - L.curlRelax * 0.7);
        const tp0 = [thumbBaseX, thumbBaseY, -0.004 * S];
        const tp1 = [thumbBaseX + tSgn * 0.036 * S, thumbBaseY + 0.036 * S, -0.020 * S - tCurl * 0.014 * S];
        const tp2 = [thumbBaseX + tSgn * 0.052 * S, thumbBaseY + 0.072 * S, -0.038 * S - tCurl * 0.026 * S];

        const thumbWeb = makeMesh(`thumb_web_saddle_${side}`, makeRoundedBox(0.036 * S, 0.044 * S, L.palmD * 0.86, 0.010 * S, 2, 2.4), matLeather);
        thumbWeb.position.set(thumbBaseX + tSgn * 0.008 * S, thumbBaseY + 0.016 * S, -0.006 * S);
        const thumbTube = makeMesh(`thumb_tube_${side}`, makeTaperedTube([tp0, tp1, tp2], [L.rThumbBase * 1.12, L.rThumbBase * 0.94, L.rThumbBase * 0.78], segTube, segRad), matFabric);
        const thumbTip = makeMesh(`thumb_tip_${side}`, makeRoundedBox(L.rThumbBase * 1.62, L.rThumbBase * 1.72, L.rThumbBase * 1.56, L.rThumbBase * 0.56, 2, 2.5), matGrip);
        thumbTip.position.set(tp2[0], tp2[1], tp2[2] - 0.004 * S);
        thumbTip.rotation.set(0.45, 0, -tSgn * 0.25);
        gloveHost.add(thumbWeb, thumbTube, thumbTip);

        if (hasKnuckleArmor) {
            const thumbGuard = makeMesh(`thumb_guard_${side}`, makeRoundedBox(L.rThumbBase * 1.48, 0.028 * S, L.rThumbBase * 0.74, 0.004 * S, 2, 2.4), matArmor);
            thumbGuard.position.set(tp1[0], tp1[1] + 0.004 * S, tp1[2] + L.rThumbBase * 0.76);
            thumbGuard.rotation.set(0.35, -tSgn * 0.35, -tSgn * 0.32);
            gloveHost.add(thumbGuard);
        }

        if (side === 'l') {
            const commsPod = markNamedPart(makeMesh('wrist_comms_pod_l', makeRoundedBox(0.056 * S, 0.044 * S, 0.018 * S, 0.006 * S, 2, 2.4), matArmor));
            commsPod.position.set(0, L.cuffH * 0.78, L.cuffD * 0.54);
            const commsBezel = makeMesh('wrist_comms_bezel_l', makeRecessedPanel(0.046 * S, 0.034 * S, 0.008 * S, 0.0035 * S, 0.004 * S, 0.0015 * S, { upAxis: '+z' }), matHardware);
            commsBezel.position.set(0, L.cuffH * 0.78, L.cuffD * 0.62);
            const commsLed = makeMesh('wrist_comms_led_l', makeRoundedBox(0.012 * S, 0.005 * S, 0.006 * S, 0.0018 * S, 1, 2.2), matEmissive, false);
            commsLed.position.set(0.016 * S, L.cuffH * 0.94, L.cuffD * 0.62);
            gloveHost.add(commsPod, commsBezel, commsLed);

            mountSurfaceDecal('decal_comms_screen_l', commsBezel, matCommsDecal, [0.036 * S, 0.026 * S], {
                face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: gloveHost
            });
        } else {
            const carabinerGroup = makeGroup('tactical_carabiner_r');
            carabinerGroup.position.set(0, 0.004 * S, -L.cuffD * 0.76);
            carabinerGroup.rotation.set(0.28, 0.18, 0.14);
            const carabinerBody = makeMesh('carabiner_body_r', makeTaperedTube([
                [-0.012 * S, 0.008 * S, 0],
                [-0.014 * S, -0.022 * S, 0],
                [0, -0.034 * S, 0],
                [0.014 * S, -0.022 * S, 0],
                [0.012 * S, 0.008 * S, 0],
                [0, 0.014 * S, 0]
            ], L.rCarabiner, segTube, segRad, { closed: true }), matHardware);
            const carabinerGate = makeMesh('carabiner_gate_r', makeRoundedBox(0.006 * S, 0.022 * S, 0.007 * S, 0.002 * S, 1, 2.2), matEmissive, false);
            carabinerGate.position.set(0.013 * S, -0.007 * S, 0);
            carabinerGroup.add(carabinerBody, carabinerGate);
            gloveHost.add(carabinerGroup);
        }

        addAutoCollider(glovePivot, { name: `col_glove_${side}`, type: 'box', parentNode: glovePivot, pad: 0.008 * S, layer: 'equipment' });
    }

    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'prop_small' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {}
    });
}